const CAT_API_KEY = import.meta.env.CAT_API_KEY; 

export async function GET() {
    const response = await fetch("https://api.thecatapi.com/v1/images/search", {
        headers: {'x-api-key': CAT_API_KEY}
    })
    const data = await response.json()
    return new Response(JSON.stringify({"url": data[0].url}))
}