async function features_loader() {
    const data = [];
    try {
        for (let i = 1; i <= 7; i++) {
            const res = await fetch(`http://localhost:5000/${i}`);
            const jsonObj = await res.json();
            data.push(jsonObj);
        }
    } catch (exception) {
        console.log(exception);
    }
    if (!data) {
            throw Error('no data');
    }
    return data 
}

export { features_loader };