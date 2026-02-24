import { createContext, useState, useEffect } from "react"

export const StoreContext = createContext()

export function StoreProvider({children}){
    const [storeConfig,setStoreConfig]= useState({

        storeNumber:" ",
        phoneNumber:" "
    })

     useEffect(() => {
            const saved = localStorage.getItem("storeConfig")
            if (saved) {
            setStoreConfig(JSON.parse(saved))
            }
        }, [])

        useEffect(() => {
                localStorage.setItem("storeConfig", JSON.stringify(storeConfig))
            }, [storeConfig])

             return (
                    <StoreContext.Provider value={{ storeConfig, setStoreConfig }}>
                    {children}
                    </StoreContext.Provider>
                )


}