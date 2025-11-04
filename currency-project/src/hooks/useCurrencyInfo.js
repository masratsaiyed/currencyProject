import { useEffect , useState } from "react";

function useCurrencyInfo(currency){
    console.log(currency)
    const [data,setData] = useState({})
    const URL = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/";

    useEffect(()=> {
       fetch(`${URL}${currency}.json`)
        .then((res) =>res.json())
        .then((res) => setData(res[currency]))
        console.log(data,'data');
    },[currency])
    return data
}
export default useCurrencyInfo;