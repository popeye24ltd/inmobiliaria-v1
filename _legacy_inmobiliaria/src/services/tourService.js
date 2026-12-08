export const loadTourConfig = async (propertyId) => {
  try {
    const response = await fetch(`/tours360/${propertyId}/tour-config.json`);
    if (!response.ok) {
      throw new Error(`No se pudo cargar la configuración del tour para ${propertyId}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error al cargar tour 360:", error);
    throw error;
  }
};
