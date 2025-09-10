# Uso de efectos secundarios 

Llamado a una aplicación, hacer una suscripción, utilizar un settimeout, se puede hacer y se va a ejecutar despues de los renderizados en un hook que se llama useEffect, funiona a través de condiciones de dependencias.

Ojo se ejecutan despues que tenemos el renderizado de nuestra aplicación 

Cuándo usar useEffect correctamente

✅ Para manejar efectos secundarios, como:

    Peticiones HTTP
    Suscripciones a eventos (WebSocket, listeners de DOM)
    Manipulación del DOM que no se puede hacer con JSX
    Configurar y limpiar timers o intervalos

❌ No usarlo para:

    Actualizar estados cuando la lógica puede manejarse dentro del render
    Sincronizar estados que podrían resolverse con un cálculo derivado (useMemo o useCallback)


    useEffect(() => {
        
    }, [])

    Se ejecuta solo cuando [] cambie 