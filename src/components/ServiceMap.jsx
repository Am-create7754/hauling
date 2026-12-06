import { useEffect, useMemo, useRef } from 'react'
import { MapContainer, TileLayer, Marker, Popup, Circle, useMap } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

// Tiles: OpenStreetMap standard tiles, darkened with a CSS filter (.ir-tiles in index.css).
// For a high-traffic production site, switch to a keyed provider (MapTiler, Stadia, CARTO).

const HOUSTON = [29.83, -95.5]

function makeIcon(active, primary) {
  const size = primary ? 18 : 14
  return L.divIcon({
    className: 'ir-marker',
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    popupAnchor: [0, -size / 2 - 4],
    html: `
      <span style="position:relative;display:block;width:${size}px;height:${size}px">
        ${active ? `<span style="position:absolute;inset:0;background:#F5A623;animation:ir-pulse 1.6s ease-out infinite"></span>` : ''}
        <span style="position:absolute;inset:0;background:${active || primary ? '#F5A623' : '#F5F4F0'};border:2px solid #171A1D;box-shadow:0 0 0 1px ${active ? '#F5A623' : 'rgba(245,244,240,.5)'}"></span>
      </span>`,
  })
}

function FlyTo({ area }) {
  const map = useMap()
  useEffect(() => {
    if (area) map.flyTo(area.coords, area.primary ? 10 : 11, { duration: 1.1 })
  }, [area, map])
  return null
}

export default function ServiceMap({ areas, activeIndex, onSelect }) {
  const markerRefs = useRef([])
  const active = activeIndex != null ? areas[activeIndex] : null
  const icons = useMemo(
    () => areas.map((a, i) => makeIcon(i === activeIndex, a.primary)),
    [areas, activeIndex],
  )

  useEffect(() => {
    if (activeIndex == null) return
    const t = setTimeout(() => markerRefs.current[activeIndex]?.openPopup(), 1150)
    return () => clearTimeout(t)
  }, [activeIndex])

  return (
    <MapContainer
      center={HOUSTON}
      bounds={areas.map((a) => a.coords)}
      boundsOptions={{ padding: [70, 70] }}
      minZoom={8}
      maxZoom={14}
      scrollWheelZoom={false}
      className="h-full w-full"
      attributionControl
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        className="ir-tiles"
      />
      <Circle
        center={[29.82, -95.5]}
        radius={48000}
        pathOptions={{ color: '#F5A623', weight: 1, dashArray: '4 6', fillColor: '#F5A623', fillOpacity: 0.05 }}
      />
      {areas.map((a, i) => (
        <Marker
          key={a.name}
          position={a.coords}
          icon={icons[i]}
          ref={(r) => (markerRefs.current[i] = r)}
          eventHandlers={{ click: () => onSelect(i) }}
          keyboard
          title={a.name}
        >
          <Popup closeButton={false}>
            <strong style={{ fontFamily: 'Barlow Condensed', fontSize: 20, textTransform: 'uppercase', letterSpacing: '.02em' }}>
              {a.name}
            </strong>
            <div style={{ fontSize: 12, opacity: 0.7, marginTop: 2 }}>{a.note}</div>
            <div style={{ fontSize: 10, marginTop: 6, letterSpacing: '.12em', textTransform: 'uppercase', color: '#b36f00' }}>
              Sample area · confirm coverage
            </div>
          </Popup>
        </Marker>
      ))}
      <FlyTo area={active} />
    </MapContainer>
  )
}
