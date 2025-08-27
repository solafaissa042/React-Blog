import { useState, useEffect } from "react";

const useWindowsize= ()=> {
    const[ windowsize, setWindowsize]=useState({
        width: undefined,
        height: undefined
    })

    useEffect(()=>{

        const handleresize=()=> {
            setWindowsize({
                width: window.innerWidth,
                height: window.innerHeight
            })
        }

        handleresize()

        window.addEventListener('resize', handleresize)

        return ()=> window.removeEventListener('resize', handleresize)

    }, [])

    return windowsize


}

export default useWindowsize