#!/bin/bash
# nginx-test.sh - Script para gestionar el entorno de pruebas Nginx

# Colores para output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Función para mostrar uso
show_help() {
    echo "Uso: $0 {start|stop|restart|reload|logs|test|status|shell}"
    echo ""
    echo "Comandos:"
    echo "  start    - Inicia el contenedor Nginx"
    echo "  stop     - Detiene el contenedor Nginx"
    echo "  restart  - Reinicia el contenedor Nginx"
    echo "  reload   - Recarga la configuración sin reiniciar"
    echo "  logs     - Muestra los logs de Nginx"
    echo "  test     - Prueba la configuración"
    echo "  status   - Muestra el estado del contenedor"
    echo "  shell    - Abre una shell dentro del contenedor"
}

# Función para verificar si Docker está corriendo
check_docker() {
    if ! docker info >/dev/null 2>&1; then
        echo -e "${RED}Error: Docker no está corriendo${NC}"
        exit 1
    fi
}

# Función para iniciar el entorno
start() {
    echo -e "${YELLOW}Iniciando entorno de pruebas Nginx...${NC}"
    check_docker

    # Crear directorios si no existen
    mkdir -p html conf.d logs ssl

    # Crear un index.html básico si no existe
    if [ ! -f "html/index.html" ]; then
        cat > html/index.html << 'EOF'
<!DOCTYPE html>
<html>
<head>
    <title>Nginx Test Environment</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 40px; }
        .container { max-width: 800px; margin: 0 auto; }
        .status { background: #e8f5e8; padding: 15px; border-radius: 5px; }
        .info { background: #e8f4f8; padding: 10px; border-radius: 5px; margin-top: 20px; }
    </style>
</head>
<body>
    <div class="container">
        <h1>🚀 Nginx Test Environment</h1>
        <div class="status">
            <h2>✅ Nginx está funcionando correctamente</h2>
            <p>Tu entorno de pruebas está listo para usar.</p>
        </div>
        <div class="info">
            <h3>Información del entorno:</h3>
            <ul>
                <li>Puerto HTTP: 8080</li>
                <li>Puerto HTTPS: 8443</li>
                <li>Logs: ./logs/</li>
                <li>Configuración: ./nginx.conf</li>
                <li>Sitios: ./conf.d/</li>
            </ul>
        </div>
    </div>
</body>
</html>
EOF
    fi

    docker-compose up -d
    if [ $? -eq 0 ]; then
        echo -e "${GREEN}✅ Nginx iniciado correctamente${NC}"
        echo -e "${YELLOW}Accede a: http://localhost:8080${NC}"
        echo -e "${YELLOW}Status: http://localhost:8080/nginx_status${NC}"
    else
        echo -e "${RED}❌ Error al iniciar Nginx${NC}"
        exit 1
    fi
}

# Función para detener el entorno
stop() {
    echo -e "${YELLOW}Deteniendo entorno de pruebas Nginx...${NC}"
    docker-compose down
    echo -e "${GREEN}✅ Nginx detenido${NC}"
}

# Función para reiniciar el entorno
restart() {
    echo -e "${YELLOW}Reiniciando entorno de pruebas Nginx...${NC}"
    docker-compose restart
    echo -e "${GREEN}✅ Nginx reiniciado${NC}"
}

# Función para recargar configuración
reload() {
    echo -e "${YELLOW}Recargando configuración de Nginx...${NC}"
    docker-compose exec nginx nginx -s reload
    if [ $? -eq 0 ]; then
        echo -e "${GREEN}✅ Configuración recargada${NC}"
    else
        echo -e "${RED}❌ Error al recargar configuración${NC}"
    fi
}

# Función para ver logs
logs() {
    echo -e "${YELLOW}Mostrando logs de Nginx (Ctrl+C para salir)...${NC}"
    docker-compose logs -f nginx
}

# Función para probar configuración
test_config() {
    echo -e "${YELLOW}Probando configuración de Nginx...${NC}"
    docker-compose exec nginx nginx -t
    if [ $? -eq 0 ]; then
        echo -e "${GREEN}✅ Configuración válida${NC}"
    else
        echo -e "${RED}❌ Error en la configuración${NC}"
    fi
}

# Función para mostrar estado
status() {
    echo -e "${YELLOW}Estado del contenedor Nginx:${NC}"
    docker-compose ps
}

# Función para abrir shell
shell() {
    echo -e "${YELLOW}Abriendo shell en el contenedor Nginx...${NC}"
    docker-compose exec nginx /bin/sh
}

# Main
case "$1" in
    start)
        start
        ;;
    stop)
        stop
        ;;
    restart)
        restart
        ;;
    reload)
        reload
        ;;
    logs)
        logs
        ;;
    test)
        test_config
        ;;
    status)
        status
        ;;
    shell)
        shell
        ;;
    *)
        show_help
        exit 1
        ;;
esac