import { useParams, useNavigate } from "react-router-dom"; // Import useNavigate
import { usePetContext } from "@/context/PetContext";
import { Heart, MapPin, Trash2, Edit } from "lucide-react"; // Import Trash2 and Edit icons
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";

const PetDetail = () => {
    const { id } = useParams<{ id: string }>();
    // 🛑 Ensure deletePet is included from the context
    const { getPet, getHealthForPet, addHealthRecord, requestAdoption, deletePet } = usePetContext(); 
    const navigate = useNavigate(); // Initialize useNavigate for redirection

    const [pet, setPet] = useState<any>(null);
    const [records, setRecords] = useState<any[]>([]);
    const [note, setNote] = useState("");
    const [requestName, setRequestName] = useState("");
    // 🛑 Assuming you need an edit mode, though we won't implement the form yet
    const [isEditing, setIsEditing] = useState(false); 

    // Load pet + records
    useEffect(() => {
        if (!id) return;
        const loadData = async () => {
            const p = await getPet(id);
            const r = await getHealthForPet(id);
            setPet(p);
            setRecords(r);
        };
        loadData();
    }, [id, getPet, getHealthForPet]);

    if (!pet) return <div className="p-8 text-center text-muted-foreground">Pet not found or loading...</div>;

    // 🛑 New Delete Handler
    const onDeletePet = async () => {
        if (!id || !deletePet) return;

        // Use a browser confirm dialog for safety
        if (window.confirm(`Are you sure you want to delete ${pet.name}? This action cannot be undone.`)) {
            try {
                // Call the delete function from your context
                await deletePet(id); 
                // Redirect the user to the pet list page
                navigate("/pets"); 
            } catch (error) {
                console.error("Failed to delete pet:", error);
                alert("Failed to delete pet.");
            }
        }
    };
    
    // ... (onAddRecord and onRequestAdopt functions remain the same) ...

    return (
        <section className="py-12">
            <div className="max-w-4xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Left section */}
                <div>
                    <div className="rounded-2xl overflow-hidden shadow-lg">
                        <img
                            src={pet.image || "/placeholder.jpg"}
                            alt={pet.name}
                            className="w-full h-96 object-cover"
                        />
                    </div>

                    <div className="mt-4 flex items-center justify-between">
                        <div>
                            <h1 className="text-2xl font-bold">{pet.name}</h1>
                            <div className="text-muted-foreground">
                                {pet.breed} · {pet.age} years
                            </div>
                            <div className="flex items-center text-sm text-muted-foreground mt-2">
                                <MapPin className="h-4 w-4 mr-1" />
                                {pet.location || "Unknown"}
                            </div>
                        </div>
                        {/* Favorite/Like button */}
                        <Button variant="ghost" size="icon" aria-label="Like">
                            <Heart className="h-5 w-5 text-red-500" />
                        </Button>
                    </div>
                    
                    {/* 🛑 MANAGEMENT BUTTONS (DELETE & EDIT) - ADDED HERE */}
                    <div className="mt-6 flex justify-end space-x-3">
                        {/* Edit Button - Placeholder functionality */}
                        <Button variant="outline" onClick={() => setIsEditing(true)}>
                            <Edit className="h-4 w-4 mr-2" />
                            Edit Details
                        </Button>
                        
                        {/* 🛑 DELETE BUTTON */}
                        <Button variant="destructive" onClick={onDeletePet}>
                            <Trash2 className="h-4 w-4 mr-2" />
                            Delete Pet
                        </Button>
                    </div>
                    {/* 🛑 END OF ADDED BUTTONS */}

                </div>

                {/* Right section */}
                {/* ... (rest of the component structure remains the same) ... */}
                <div>
                    <div className="bg-card p-6 rounded-2xl shadow">
                        <h3 className="font-semibold mb-2">About</h3>
                        <p className="text-sm text-muted-foreground">{pet.description || "No description available."}</p>

                        {/* Health Records */}
                        <div className="mt-6">
                            <h4 className="font-semibold mb-2">Health Records</h4>
                            <form onSubmit={onAddRecord} className="flex gap-2 mb-4">
                                <input
                                    value={note}
                                    onChange={(e) => setNote(e.target.value)}
                                    placeholder="Notes (vaccination, vet visit)"
                                    className="flex-1 p-2 rounded-md border border-input bg-background"
                                />
                                <Button type="submit">Add</Button>
                            </form>

                            <div className="space-y-3">
                                {records.length === 0 ? (
                                    <div className="text-sm text-muted-foreground">No records yet.</div>
                                ) : (
                                    records.map((r, i) => (
                                        <div
                                            key={r.id || i}
                                            className="p-3 bg-background rounded-md border border-input"
                                        >
                                            <div className="text-sm font-semibold">{r.title}</div>
                                            <div className="text-xs text-muted-foreground">
                                                {new Date(r.date).toLocaleDateString()}
                                            </div>
                                            <div className="text-sm mt-1">{r.notes}</div>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>

                        {/* Adoption Request */}
                        <div className="mt-6">
                            <h4 className="font-semibold mb-2">Request Adoption</h4>
                            <form onSubmit={onRequestAdopt} className="flex gap-2">
                                <input
                                    value={requestName}
                                    onChange={(e) => setRequestName(e.target.value)}
                                    placeholder="Your name"
                                    className="flex-1 p-2 rounded-md border border-input bg-background"
                                />
                                <Button type="submit">Request</Button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default PetDetail;