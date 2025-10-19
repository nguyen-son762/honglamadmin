import React, { useEffect } from 'react'
import 'leaflet/dist/leaflet.css'
import {
  MapContainer,
  Marker,
  Popup,
  TileLayer,
  useMap,
  useMapEvents,
} from 'react-leaflet'

// Type definitions
interface Location {
  lat: number
  lng: number
}

interface MapProps {
  value: Location | undefined
  onValueChange: (value: Location | undefined) => void
}

interface LocationMarkerProps {
  onClickLocation: (location: Location) => void
}

interface MapControllerProps {
  value: Location | undefined
}

// Default center coordinates (Hà Nội)
const DEFAULT_CENTER: Location = { lat: 21.0278, lng: 105.8342 }

// Component to handle map flyTo when value changes
const MapController: React.FC<MapControllerProps> = ({ value }) => {
  const map = useMap()

  useEffect(() => {
    if (value) {
      map.flyTo([value.lat, value.lng], map.getMaxZoom() - 2)
    }
  }, [value, map])

  return null
}

const Map: React.FC<MapProps> = ({ value, onValueChange }) => {
  const LocationMarker: React.FC<LocationMarkerProps> = ({
    onClickLocation,
  }) => {
    const map = useMapEvents({
      click: (e) => {
        const { lat, lng } = e.latlng
        const newLocation = { lat, lng }
        onClickLocation(newLocation)
        map.flyTo([lat, lng], map.getMaxZoom() - 2)
      },
    })

    return (
      value && (
        <Marker position={value}>
          <Popup>📍 Bạn đang ở đây!</Popup>
        </Marker>
      )
    )
  }

  const center: [number, number] = [
    value?.lat ?? DEFAULT_CENTER.lat,
    value?.lng ?? DEFAULT_CENTER.lng,
  ]

  return (
    <MapContainer
      center={center}
      zoom={10}
      style={{
        height: '280px',
        width: '100%',
        zIndex: 9,
        borderRadius: '10px',
      }}
    >
      <TileLayer
        url='https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
        attribution='© OpenStreetMap contributors'
      />
      <MapController value={value} />
      <LocationMarker onClickLocation={onValueChange} />
    </MapContainer>
  )
}

export default Map
