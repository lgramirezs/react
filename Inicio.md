# Curso de react 

## Importante para leer Diferencias entre vuejs y react

Vue.js y React son dos las bibliotecas/frameworks de javascript más populares para construir interfaces de usuario, pero tienen filosofías y formas de trabjar distintas. 

## Naturaleza y enfoque 

Vuejs- Framework progresivo. Incluye más cosas listas para usar (reactividad, directivas, transiciones, enrutador y opciones oficiales para estado global).

React- Librería centrada en la vista. Necesita complementarse con otras librerías paa enrutado, manejo de estado, etc.

## Sintaxis 

Vuejs- Usa templates declarativos (template) para estructurar el HTML, lo que separa claramente HTML, CSS y JS dentro de un Single File Component.

React- Usa JSX, que mezcla HTML y JS en el mismo archivo, favoreciendo el enfoque Javascript-first

## Curva de aprendizaje 

Vuejs- Mas sencillo para principiantes, sintaxis intuitiva y menos configuraciones iniciales 

React- Requiere familiarizarse con conceptos como hooks, props drilling y un ecosistema más fragmentado 

## Reactividad

Vuejs- Sistema de reactividad basado en proxies y ref / reactive, detecta cambios automáticamente en la mayoría de los casos.

Importante:

En el contexto de Vue.js, la palabra "proxy" se refiere a dos conceptos principales:

1. Sistema de Reactividad de Vue 3

Desde la versión 3, Vue utiliza el objeto Proxy de JavaScript como la base de su sistema de reactividad. Un Proxy es un objeto que envuelve a otro objeto (target) y permite interceptar y redefinir operaciones fundamentales sobre él, como la obtención (get) o la asignación (set) de propiedades.

2. Proxy de Servidor de Desarrollo

También se usa el término "proxy" para referirse a una funcionalidad del servidor de desarrollo de Vue CLI. Esta herramienta te permite redirigir (hacer "proxy") las peticiones a una API en otro servidor durante el desarrollo local.


React-Basado en el concepto de state e inmutabilidad. Necesita volver a renderizar el componente cuando cambia el estado 

## Ecosistema oficial 

Vuejs- Ofrece herramientas oficiales con Vue router, Pinia, Vite y transiciones integradas

React- No tiene soluciones oficiales para router o estado global, normalmente se usan librerías externas como React Router o Redux

## Rendimiento 

Ambos son muy rápidos, pero:

    - Vuejs optimiza actualizaciones de DOM automáticamente 
    - React depende mas del virtual DOM y el re-render controlado como memoization (React.memo, useMemo, useCallback)

