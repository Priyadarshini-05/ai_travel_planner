export interface Place {
    id: string;
    name: string;
    category: 'Culture' | 'Food' | 'Adventure' | 'Nature' | 'Photography' | 'Nightlife';
    description: string;
    cost: number;
    duration: number; // in hours
    rating: number;
    reviews: number;
    image: string;
    coordinates: { lat: number; lng: number };
    mapsUrl?: string; // Link to Google Maps
    isHiddenGem?: boolean;
    destinationId: string; // Link to parent destination
}

export interface DayPlan {
    day: number;
    date?: string;
    theme: string;
    places: Place[];
    totalCost: number;
}

export interface Itinerary {
    destination: string;
    days: number;
    totalCost: number;
    currency: string;
    plans: DayPlan[];
    aiTip?: string; // New field for AI insights
}

// Mock data removed. Connections to backend API active.


interface GenerateOptions {
    destinationName: string;
    days: number;
    interests: string[];
    budget: number;
    safetyMode?: boolean;
}

const API_URL = `${import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000'}/api`;

const MOCK_ITINERARY = (destination: string, days: number): Itinerary => {
    const destLower = destination?.toLowerCase() || "";
    const isChennai = destLower.includes('chennai');
    const isIndia = destLower === 'india' || destLower.includes('bharat');

    const defaultCity = isIndia ? "India (Golden Triangle)" : (isChennai ? "Chennai, India" : "Goa, India");

    return {
        destination: destination || defaultCity,
        days: days || 3,
        totalCost: isIndia ? 25000 : (isChennai ? 12000 : 15000),
        currency: "₹",
        aiTip: isIndia
            ? "India's Golden Triangle is best explored via the Gatiman Express. Don't forget to try the street food in Chandni Chowk!"
            : (isChennai
                ? "Chennai is the gateway to South India. Try the filter coffee at Mylapore and catch the sunrise at Marina Beach!"
                : "Goa is best explored on a scooter. Don't miss the sunset at Chapora Fort!"),
        plans: Array.from({ length: days || 3 }, (_, i) => ({
            day: i + 1,
            theme: isIndia
                ? (i === 0 ? "The Heart of Delhi" : i === 1 ? "Taj Mahal & Agra Fort" : "Pink City Wonders")
                : (isChennai
                    ? (i === 0 ? "Heritage & Temples" : i === 1 ? "Coastal Charm" : "Modern Chennai & Shopping")
                    : (i === 0 ? "Beach Bliss & Sunsets" : i === 1 ? "Cultural Heritage" : "Adventure & Nature")),
            totalCost: isIndia ? 8000 : (isChennai ? 4000 : 5000),
            places: [
                {
                    id: `p-${i}-1`,
                    name: isIndia
                        ? (i === 0 ? "Red Fort, Delhi" : i === 1 ? "Taj Mahal, Agra" : "Amer Fort, Jaipur")
                        : (isChennai
                            ? (i === 0 ? "Kapaleeshwarar Temple" : i === 1 ? "Marina Beach" : "DakshinaChitra")
                            : (i === 0 ? "Baga Beach" : i === 1 ? "Basilica of Bom Jesus" : "Dudhsagar Falls")),
                    category: (isIndia && i === 1) ? "Photography" : (i === 1 ? "Nature" : "Culture"),
                    description: isIndia
                        ? (i === 0 ? "Iconic Mughal-era fort complex in the heart of Old Delhi." : i === 1 ? "An immense mausoleum of white marble, built in Agra between 1631 and 1648." : "A stunning hilltop fort with fusion architecture and elephant rides.")
                        : (isChennai
                            ? (i === 0 ? "An iconic 7th-century temple with stunning Dravidian architecture." : i === 1 ? "One of the longest urban beaches in the world." : "A living-history museum of South Indian heritage.")
                            : "Experience the vibrant energy and beautiful coastline."),
                    cost: isIndia ? (i === 1 ? 1100 : 500) : (isChennai ? 50 : 500),
                    duration: isIndia ? 4 : 3,
                    rating: 4.9,
                    reviews: 5000,
                    image: `https://loremflickr.com/1200/800/${isIndia ? (i === 0 ? 'delhi,fort' : i === 1 ? 'tajmahal,agra' : 'jaipur,palace') : (isChennai ? (i === 0 ? 'temple,india' : i === 1 ? 'beach,ocean' : 'museum,culture') : (i === 0 ? 'beach' : i === 1 ? 'church' : 'waterfall'))},travel/all`,
                    coordinates: isIndia
                        ? (i === 0 ? { lat: 28.6562, lng: 77.2410 } : i === 1 ? { lat: 27.1751, lng: 78.0421 } : { lat: 26.9855, lng: 75.8513 })
                        : (isChennai ? { lat: 13.0827, lng: 80.2707 } : { lat: 15.555, lng: 73.751 }),
                    destinationId: "1"
                },
                {
                    id: `p-${i}-2`,
                    name: isIndia
                        ? (i === 0 ? "Chandni Chowk" : i === 1 ? "Agra Fort" : "Hawa Mahal")
                        : (isChennai
                            ? (i === 0 ? "Saravana Bhavan" : i === 1 ? "San Thome Basilica" : "Phoenix MarketCity")
                            : (i === 0 ? "Britto's" : i === 1 ? "Viva Panjim" : "Spice Plantation")),
                    category: (isIndia && i === 0) ? "Food" : (i === 0 ? "Food" : (i === 1 ? "Culture" : "Adventure")),
                    description: isIndia
                        ? (i === 0 ? "Famous for its parathas and vibrant marketplace atmosphere." : i === 1 ? "The main residence of the emperors of the Mughal Dynasty until 1638." : "The 'Palace of Winds' with its unique five-story exterior.")
                        : "A local favorite for authentic dining and experiences.",
                    cost: isIndia ? 1000 : 1200,
                    duration: 2,
                    rating: 4.7,
                    reviews: 3500,
                    image: `https://loremflickr.com/1200/800/${isIndia ? 'india,history' : (isChennai ? 'indian,food' : 'food,restaurant')}/all`,
                    coordinates: isIndia
                        ? (i === 0 ? { lat: 28.6600, lng: 77.2300 } : i === 1 ? { lat: 27.1795, lng: 78.0211 } : { lat: 26.9239, lng: 75.8267 })
                        : (isChennai ? { lat: 13.1, lng: 80.3 } : { lat: 15.556, lng: 73.752 }),
                    destinationId: "1"
                }
            ]
        }))
    };
};

export async function generateItinerary({ destinationName, days, interests, budget, safetyMode }: GenerateOptions): Promise<Itinerary> {
    console.log("Static Mode: Generating mock itinerary...");

    // Artificial delay for better UX
    await new Promise(resolve => setTimeout(resolve, 1500));

    try {
        // We still attempt the API so the user can see if it works, 
        // but we return the mock data if it fails or if we want "static" results.
        const response = await fetch(`${API_URL}/itinerary/generate`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                destination: destinationName,
                days,
                interests,
                budget,
                safetyMode
            }),
        });

        if (!response.ok) {
            console.warn("API failed, falling back to static data.");
            return MOCK_ITINERARY(destinationName, days);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.warn("Network error, providing static generate page result:", error);
        return MOCK_ITINERARY(destinationName, days);
    }
}

export async function saveTrip(itinerary: Itinerary): Promise<any> {
    try {
        const response = await fetch(`${API_URL}/trips/save`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(itinerary),
        });
        return await response.json();
    } catch (error) {
        console.error('Save API Error:', error);
        throw error;
    }
}

export async function getSavedTrips(): Promise<Itinerary[]> {
    try {
        const response = await fetch(`${API_URL}/trips`);
        return await response.json();
    } catch (error) {
        console.error('Fetch API Error:', error);
        throw error;
    }
}

export async function deleteTrip(id: string): Promise<any> {
    try {
        const response = await fetch(`${API_URL}/trips/${id}`, {
            method: 'DELETE',
        });
        return await response.json();
    } catch (error) {
        console.error('Delete API Error:', error);
        throw error;
    }
}

