import {useEffect,useState} from 'react';

export function useCurrencyInfo(currency) {
    const [data,setData] = useState({});
    useEffect(() => {
        fetch(`https://v6.exchangerate-api.com/v6/1237feb1c784430686594814/latest/USD`)
        .then((res) => res.json())
        .then((res) => setData(res[currency]))
        console.log(data);

    },[currency])
    return data;
}


