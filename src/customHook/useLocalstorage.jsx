import { useState,useEffect } from "react"

export default function useLocalstorage({key,initialValue}) {
   const [storedValue, setStoredValue] = useState(() => {
		try {
			const item = window.localStorage.getItem(key);
			return item ? JSON.parse(item) : (typeof initialValue === 'function' ? initialValue() : initialValue);
		} catch (error) {
			// If JSON parsing fails or access to localStorage is blocked, fallback to initialValue
			return typeof initialValue === 'function' ? initialValue() : initialValue;
		}
	});

	useEffect(() => {
		try {
			if (
				storedValue === undefined ||
				(Array.isArray(storedValue) && storedValue.length === 0)
			) {
				window.localStorage.removeItem(key);
			} else {
				window.localStorage.setItem(key, JSON.stringify(storedValue));
			}
		} catch (error) {
			// ignore write errors
		}
	}, [key, storedValue]);

	const setValue = (value) => {
		setStoredValue((currentValue) =>
			typeof value === 'function' ? value(currentValue) : value
		);
	};

	return [storedValue, setValue];

    
}
