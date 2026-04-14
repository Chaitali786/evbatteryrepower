import { useEffect, useState } from "react";


const useFetch = (id = "") => {
  const [data, setData] = useState([])
  const URL = `${import.meta.env.VITE_SUPABASE_URL}/rest/v1/repower_fleet`
  const API_ENDPOINT = id ? `${URL}?id=eq.${id}&select=*`:`${URL}?select=*`
  
  console.log("APIENDPOINT IS :",API_ENDPOINT)
  const getCarModel = async() => {
    try{
       const response = await fetch(API_ENDPOINT, {
          headers: {
            "apikey": import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
            "Authorization": `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`
          }
        });
        const resultData = await response.json()
        setData(id? resultData[0]:resultData)
    }catch(error){
      console.log(error)
    }
    //const { data } = await supabase.from("repower_fleet").select();
    //setData(data);
  }
  useEffect(() => {
    getCarModel()
  }, [id])

  return data
}
export default useFetch