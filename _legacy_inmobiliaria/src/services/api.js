export const fetchProperties = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        {
          id: "prop-102",
          title: "Residencia Minimalista Las Cumbres",
          type: "Casa",
          price: 485000,
          currency: "USD",
          city: "Guadalajara",
          zone: "Puerta de Hierro",
          bedrooms: 4,
          bathrooms: 4.5,
          area: 380,
          thumbnail: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
          has360: true,
          tourId: "prop-102",
          description: "Impresionante residencia de diseño vanguardista con acabados en mármol Carrara, doble altura en sala de estar y recorrido virtual interactivo en 360 grados.",
          featured: true
        },
        {
          id: "prop-103",
          title: "Penthouse Skyview Cosmopolita",
          type: "Departamento",
          price: 350000,
          currency: "USD",
          city: "Ciudad de México",
          zone: "Polanco",
          bedrooms: 3,
          bathrooms: 3,
          area: 240,
          thumbnail: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
          has360: true,
          tourId: "prop-102",
          description: "Penthouse exclusivo con terraza privada y domótica integrada de última generación.",
          featured: true
        }
      ]);
    }, 200);
  });
};
