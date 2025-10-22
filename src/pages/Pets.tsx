import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { api } from "../lib/api"; // 🛑 FIX: Use relative path (no extension)
import PetCard from "../components/PetCard"; // 🛑 FIX: Use relative path (no extension)
import { buttonVariants } from "../components/ui/button"; // 🛑 FIX: Use relative path (no extension)

// Define a type for the Pet object based on your schema
interface Pet {
  id: string;
  name: string;
  breed?: string | null;
  age?: number | null;
  image?: string | null;
  // Add other fields as needed by PetCard
}

// Define the fetch function to call the secure API
const fetchUserPets = async (): Promise<Pet[]> => {
  // This call will automatically include the JWT token via your Axios interceptor
  const response = await api.get("/pets");
  return response.data; // Should return the array of pets
};

const Pets = () => {
  // 🛑 Use useQuery to fetch data
  const {
    data: pets,
    isLoading,
    error,
  } = useQuery<Pet[], Error>({
    queryKey: ["userPets"], // Unique key for the query
    queryFn: fetchUserPets,
  });

  // Handle loading state
  if (isLoading) {
    return (
      <div className="p-12 text-center text-lg">Loading your pets...</div>
    );
  }

  // Handle error state
  if (error) {
    // You should check for 401/403 status here if needed, but the protect middleware handles this
    return (
      <div className="p-12 text-center text-red-600">
        Error loading pets: {error.message}
      </div>
    );
  }

  // Ensure pets is an array before using .map
  const petsList: Pet[] = pets || [];

  return (
    <section className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          {/* 🛑 Updated title to reflect user-specific view */}
          <h2 className="text-3xl font-bold">My Pets</h2>

          {/* 🛑 Add a button to navigate to the Add Pet form */}
          <Link
            to="/add-pet"
            className={buttonVariants({ variant: "default" })} // Use button styles
          >
            Add New Pet
          </Link>
        </div>

        {/* 🛑 Handle no pets found state */}
        {petsList.length === 0 ? (
          <div className="text-center p-12 border rounded-lg bg-card text-card-foreground">
            <p className="text-xl mb-4">You haven't added any pets yet!</p>
            <Link
              to="/add-pet"
              className="text-primary hover:underline font-medium"
            >
              Click here to add your first pet
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {petsList.map((p: Pet) => (
              // 🛑 FIX: Use p.id (from schema) instead of p.pet_id
              <Link key={p.id} to={`/pets/${p.id}`}>
                <PetCard pet={p} />
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Pets;

