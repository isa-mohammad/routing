import { useEffect, useState } from 'react';

const useDebounce = (value: string, delay: number) => {
    const [debouncedValue, setdebouncedValue] = useState(value);

    useEffect(() => {
        const timerId = setTimeout(() => {
            setdebouncedValue(value);
        }, delay);
        return () => clearTimeout(timerId);
    }, [value, delay]);

    return debouncedValue;
}   

export default useDebounce