// src/pages/AddPet.tsx (Revised for API integration)

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
// 🛑 Use alias paths assuming @ resolves to src/
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api"; // 🛑 Use alias path
import { useToast } from "@/components/ui/use-toast"; // 🛑 Use alias path

// Define the shape of the form data
interface PetFormData {
  name: string;
  breed: string;
  age: string; // Keep as string for form input, parse on submit
  location: string;
  image: string;
  description: string;
}

// Define the expected shape of the API response
interface ApiPetResponse {
  pet_id: string;
  // ... other fields the API might return
}

// Define the shape of the data sent to the API
interface ApiPetPayload {
  name: string;
  breed: string;
  age: number; // API likely expects a number
  location: string;
  image: string;
  description: string;
}

const AddPet = () => {
  const [form, setForm] = useState<PetFormData>({
    name: "",
    breed: "",
    age: "",
    location: "",
    image: "",
    description: "",
  });
  const navigate = useNavigate();
  const queryClient = useQueryClient(); // Used to refresh the pet list after success
  const { toast } = useToast(); // Get toast function from the hook

  // 1. Define the mutation function to POST to the backend
  const addPetMutation = useMutation<ApiPetResponse, Error, ApiPetPayload>({
    mutationFn: (newPetData) => api.post("/pets", newPetData),
    onSuccess: (response) => {
      // Invalidate the 'userPets' query cache to automatically refetch the pet list
      queryClient.invalidateQueries({ queryKey: ["userPets"] });

      // Assuming backend returns { data: { pet_id, ... } } or { pet_id, ... }
      const newPetId = response.data?.pet_id || response.pet_id;

      if (!newPetId) {
        console.error("Could not find pet_id in response:", response);
        toast({
          title: "Pet Added (with warning)",
          description: `${form.name} was added, but redirect failed.`,
          variant: "destructive",
        });
        navigate("/pets"); // Fallback redirect
        return;
      }

      toast({
        title: "Pet Added!",
        description: `${form.name} is now listed.`,
      });

      // Redirect to the newly created pet's detail page
      navigate(`/pets/${newPetId}`);
    },
    onError: (error) => {
      console.error("Pet creation failed:", error);
      toast({
        title: "Creation Failed",
        description:
          "Could not add pet. Check if all required fields are filled.",
        variant: "destructive",
      });
    },
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((s) => ({ ...s, [e.target.name]: e.target.value }));
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Data to send to the backend
    const petDataToSend: ApiPetPayload = {
      ...form,
      age: parseInt(form.age, 10), // Ensure age is a number
    };

    // Check for NaN age just in case
    if (isNaN(petDataToSend.age)) {
      toast({
        title: "Invalid Age",
        description: "Please enter a valid number for age.",
        variant: "destructive",
      });
      return;
    }

    addPetMutation.mutate(petDataToSend);
  };

  return (
    <section className="py-12">
      <div className="max-w-2xl mx-auto px-4">
        <h2 className="text-2xl font-bold mb-4">Add a Pet</h2>
        <form
          onSubmit={onSubmit}
          className="space-y-4 bg-card p-6 rounded-2xl shadow"
        >
          <Input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Name"
            required
          />
          <Input
            name="breed"
            value={form.breed}
            onChange={handleChange}
            placeholder="Breed"
          />
          {/* 🛑 Use type="number" for age */}
          <Input
            name="age"
            value={form.age}
            onChange={handleChange}
            placeholder="Age (Years)"
            type="number"
            required
          />
          <Input
            name="location"
            value={form.location}
            onChange={handleChange}
            placeholder="Location"
            required
          />
          <Input
            name="image"
            value={form.image}
            onChange={handleChange}
            placeholder="Image URL (Optional)"
          />
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            className="w-full p-3 rounded-md bg-background border border-input min-h-[100px]"
            placeholder="Description"
          />
          <div className="flex justify-end">
            <Button
              type="submit"
              variant="default" // Assuming 'hero' isn't a default variant, fallback to 'default'
              disabled={addPetMutation.isPending} // Disable button while loading
            >
              {addPetMutation.isPending ? "Creating..." : "Create Pet"}
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default AddPet;

