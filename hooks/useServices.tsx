"use client";

import { services } from "@/lib/services";

const useServices = () => {
    const getAllServices = () => services;

    const getServiceById = (id: string) => {
        return services.find((service) => service.id === id);
    };

    const getServicesByCategory = (category: string) => {
        return services.filter(
            (service) =>
                service.category.toLowerCase() === category.toLowerCase(),
        );
    };

    return {
        getAllServices,
        getServiceById,
        getServicesByCategory,
    };
};

export default useServices;
