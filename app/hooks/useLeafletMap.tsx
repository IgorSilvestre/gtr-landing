"use client";

import { useEffect, useRef, useState, useCallback } from "react";

interface MapOptions {
  center: { lat: number; lng: number };
  zoom: number;
}

interface MarkerData {
  position: { lat: number; lng: number };
  title: string;
  address: string;
}

export const useLeafletMap = (mapOptions: MapOptions) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);
  const currentMarkerRef = useRef<any>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [leafletLoaded, setLeafletLoaded] = useState(false);

  // Carrega o Leaflet apenas no cliente
  useEffect(() => {
    const loadLeaflet = async () => {
      if (typeof window !== "undefined" && !leafletLoaded) {
        try {
          // Carrega dinamicamente o Leaflet apenas no cliente
          const leafletModule = await import("leaflet");

          // Carrega o CSS do Leaflet dinamicamente
          if (!document.querySelector('link[href*="leaflet"]')) {
            const link = document.createElement("link");
            link.rel = "stylesheet";
            link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
            link.integrity =
              "sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=";
            link.crossOrigin = "";
            document.head.appendChild(link);
          }

          setLeafletLoaded(true);
        } catch (error) {
          console.error("Erro ao carregar Leaflet:", error);
        }
      }
    };

    loadLeaflet();
  }, [leafletLoaded]);

  useEffect(() => {
    const initMap = async () => {
      if (typeof window === "undefined" || !leafletLoaded) return;

      try {
        if (mapRef.current && !mapInstanceRef.current) {
          // Carrega o Leaflet dinamicamente
          const leafletModule = await import("leaflet");
          const L = leafletModule.default;

          // Fix para o ícone do marker do Leaflet
          delete (L.Icon.Default.prototype as any)._getIconUrl;
          L.Icon.Default.mergeOptions({
            iconRetinaUrl:
              "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
            iconUrl:
              "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
            shadowUrl:
              "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
          });

          const leafletMap = L.map(mapRef.current, {
            center: [mapOptions.center.lat, mapOptions.center.lng],
            zoom: mapOptions.zoom,
            zoomControl: true,
            scrollWheelZoom: true,
          });

          // Adiciona layer do OpenStreetMap
          L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
            attribution:
              '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
            maxZoom: 19,
          }).addTo(leafletMap);

          mapInstanceRef.current = leafletMap;
          setIsLoaded(true);
        }
      } catch (error) {
        console.error("Erro ao carregar mapa:", error);
      }
    };

    initMap();

    // Cleanup function
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
        setIsLoaded(false);
      }
    };
  }, [leafletLoaded]);

  const addMarker = useCallback(
    async (markerData: MarkerData) => {
      const map = mapInstanceRef.current;
      if (!map || !leafletLoaded) return;

      try {
        // Carrega o Leaflet dinamicamente
        const leafletModule = await import("leaflet");
        const L = leafletModule.default;

        // Remove o marker anterior se existir
        if (currentMarkerRef.current) {
          map.removeLayer(currentMarkerRef.current);
        }

        // Cria novo marker
        const marker = L.marker([
          markerData.position.lat,
          markerData.position.lng,
        ])
          .addTo(map)
          .bindPopup(
            `
          <div style="padding: 8px; font-family: Arial, sans-serif;">
            <h3 style="margin: 0 0 8px 0; font-size: 14px; font-weight: 600; color: #091134;">
              ${markerData.title}
            </h3>
            <p style="margin: 0; font-size: 12px; color: #666; line-height: 1.4;">
              ${markerData.address}
            </p>
          </div>
        `
          )
          .openPopup();

        // Centraliza o mapa no novo marker com animação suave
        map.setView([markerData.position.lat, markerData.position.lng], 16, {
          animate: true,
          duration: 0.5,
        });

        currentMarkerRef.current = marker;
      } catch (error) {
        console.error("Erro ao adicionar marker:", error);
      }
    },
    [leafletLoaded]
  );

  return {
    mapRef,
    map: mapInstanceRef.current,
    isLoaded,
    addMarker,
  };
};
