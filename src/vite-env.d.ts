/// <reference types="vite/client" />
declare module 'monaco-yaml/yaml.worker?worker' {
  const WorkerFactory: new () => Worker
  export default WorkerFactory
}
