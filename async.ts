async function loadData() {
    const url ="https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&daily=weather_code,temperature_2m_max,temperature_2m_min";
    try {
        const response = await fetch(url);
        if(!response.ok){
            throw new Error(`HTTP ${response.status}`);
        }
        const result = await response.json();
        console.log(result);
    }
    catch (error:unknown){
        console.error(error);
    }
}


useEffect(() => {
    loadData();
}, []);
