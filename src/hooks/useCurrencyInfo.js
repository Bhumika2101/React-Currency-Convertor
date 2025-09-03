import { useEffect, useState } from "react";

export function useCurrencyInfo(baseCurrency) {
  const [data, setData] = useState({});

  useEffect(() => {
    if (!baseCurrency) return;

    fetch(`https://v6.exchangerate-api.com/v6/1237feb1c784430686594814/latest/${baseCurrency.toUpperCase()}`)
      .then((res) => res.json())
      .then((res) => {
        if (res.result === "success") {
          setData(res.conversion_rates);
        } else {
          setData({});
          console.warn("Failed to fetch rates", res);
        }
      })
      .catch((err) => {
        console.error("API error:", err);
        setData({});
      });
  }, [baseCurrency]);

  return data;
}
