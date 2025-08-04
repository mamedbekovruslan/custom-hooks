import { useState, useEffect, useCallback } from 'react';

export function useFetch(url) {
    const [data, setData] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const [fetchOptions, setFetchOptions] = useState({});

    const fetchData = useCallback(async () => {
        setIsLoading(true);
        setError(null);

        try {
            // Добавляем параметры к URL если они есть
            const queryParams = fetchOptions.params
                ? `?${new URLSearchParams(fetchOptions.params).toString()}`
                : '';
            const fullUrl = `${url}${queryParams}`;

            const response = await fetch(fullUrl);
            if (!response.ok) {
                throw new Error(`Ошибка запроса! Статус: ${response.status}`);
            }
            const jsonData = await response.json();
            setData(jsonData);
        } catch (err) {
            setError(err.message || 'Произошла неизвестная ошибка');
        } finally {
            setIsLoading(false);
        }
    }, [url, fetchOptions]);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    const refetch = useCallback((options = {}) => {
        setFetchOptions(options);
    }, []);

    return { data, isLoading, error, refetch };
}