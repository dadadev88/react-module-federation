
import React from 'react';

const FEATURES = [
    { id: 1, name: "Shell or Host App", description: "The shell or host app is the app that will load the other apps." },
    { id: 2, name: "Microfrontend or Remote App", description: "The microfrontend or remote app is the app that will be loaded by the shell or host app." },
    { id: 3, name: "Shared Code", description: "Shared code is the code that is shared between the shell or host app and the microfrontend or remote app." },
    { id: 4, name: "Deployment", description: "Deployment is the process of deploying the shell or host app and the microfrontend or remote app to a server." },
];

export const HomeApp: React.FC = () => {
    return (
      <div className="bg-gray-900 py-24 sm:py-32 min-h-screen">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:text-center">
            <p className="mt-2 text-4xl font-semibold tracking-tight text-pretty text-white sm:text-5xl lg:text-balance">Microfrontend Blog</p>
            <p className="mt-2 text-4xl font-semibold tracking-tight text-pretty text-white sm:text-5xl lg:text-balance">Module Federation</p>
            <p className="mt-6 text-lg/8 text-gray-300">Module Federation is a feature of Webpack that allows you to share code between multiple applications. You can use it to share code between multiple applications.</p>
          </div>
          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-4xl">
            <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-10 lg:max-w-none lg:grid-cols-2 lg:gap-y-16">
              {FEATURES.map((feature) => (
                <div className="relative pl-16" key={feature.id}>
                  <dt className="text-base/7 font-semibold text-white">
                    <div className="absolute top-0 left-0 flex size-10 items-center justify-center rounded-lg bg-indigo-500">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" data-slot="icon" aria-hidden="true" className="size-6 text-white">
                        <path d="M12 16.5V9.75m0 0 3 3m-3-3-3 3M6.75 19.5a4.5 4.5 0 0 1-1.41-8.775 5.25 5.25 0 0 1 10.233-2.33 3 3 0 0 1 3.758 3.848A3.752 3.752 0 0 1 18 19.5H6.75Z" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  {feature.name}
                </dt>
                <dd className="mt-2 text-base/7 text-gray-400">{feature.description}</dd>
              </div>
            ))}
            </dl>
          </div>
        </div>
      </div>
    );
};