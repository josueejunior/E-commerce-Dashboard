import { useEffect, useRef } from 'react'
import * as d3 from 'd3'
import './WeatherMap.css'

const WeatherMap = ({ data }) => {
    const svgRef = useRef()

    useEffect(() => {
        if (!data || !data.coordinates) return

        // Clear previous visualization
        d3.select(svgRef.current).selectAll('*').remove()

        // Set dimensions
        const width = svgRef.current.clientWidth
        const height = 400

        // Create SVG
        const svg = d3.select(svgRef.current)
            .attr('width', width)
            .attr('height', height)

        // Create projection (centered on Brazil)
        const projection = d3.geoMercator()
            .center([data.coordinates.lon, data.coordinates.lat])
            .scale(50000)
            .translate([width / 2, height / 2])

        // Draw background
        svg.append('rect')
            .attr('width', width)
            .attr('height', height)
            .attr('fill', '#f0f4f8')

        // Create radial gradient for weather effect
        const gradient = svg.append('defs')
            .append('radialGradient')
            .attr('id', 'weather-gradient')

        gradient.append('stop')
            .attr('offset', '0%')
            .attr('stop-color', '#667eea')
            .attr('stop-opacity', 0.3)

        gradient.append('stop')
            .attr('offset', '50%')
            .attr('stop-color', '#764ba2')
            .attr('stop-opacity', 0.2)

        gradient.append('stop')
            .attr('offset', '100%')
            .attr('stop-color', '#764ba2')
            .attr('stop-opacity', 0)

        // Add weather circles
        const circles = [
            { radius: 150, opacity: 0.3 },
            { radius: 100, opacity: 0.4 },
            { radius: 50, opacity: 0.5 }
        ]

        circles.forEach((circle, i) => {
            svg.append('circle')
                .attr('cx', width / 2)
                .attr('cy', height / 2)
                .attr('r', 0)
                .attr('fill', 'url(#weather-gradient)')
                .attr('stroke', '#667eea')
                .attr('stroke-width', 2)
                .attr('stroke-opacity', circle.opacity)
                .attr('fill-opacity', circle.opacity)
                .transition()
                .duration(1000)
                .delay(i * 200)
                .attr('r', circle.radius)
        })

        // Add animated pulse effect
        const pulse = () => {
            svg.append('circle')
                .attr('cx', width / 2)
                .attr('cy', height / 2)
                .attr('r', 10)
                .attr('fill', 'none')
                .attr('stroke', '#667eea')
                .attr('stroke-width', 3)
                .attr('opacity', 1)
                .transition()
                .duration(2000)
                .attr('r', 100)
                .attr('opacity', 0)
                .on('end', pulse)
        }
        pulse()

        // Add center marker
        svg.append('circle')
            .attr('cx', width / 2)
            .attr('cy', height / 2)
            .attr('r', 0)
            .attr('fill', '#667eea')
            .attr('stroke', 'white')
            .attr('stroke-width', 3)
            .style('filter', 'drop-shadow(0 4px 6px rgba(0,0,0,0.3))')
            .transition()
            .duration(500)
            .attr('r', 15)

        // Add location pin icon
        const pinGroup = svg.append('g')
            .attr('transform', `translate(${width / 2}, ${height / 2 - 40})`)
            .attr('opacity', 0)

        pinGroup.append('path')
            .attr('d', 'M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z')
            .attr('transform', 'translate(-12, -2) scale(2)')
            .attr('fill', '#f56565')
            .attr('stroke', 'white')
            .attr('stroke-width', 1)
            .style('filter', 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))')

        pinGroup.transition()
            .duration(500)
            .delay(300)
            .attr('opacity', 1)

        // Add compass
        const compassGroup = svg.append('g')
            .attr('transform', `translate(${width - 70}, 70)`)

        // Compass circle
        compassGroup.append('circle')
            .attr('cx', 0)
            .attr('cy', 0)
            .attr('r', 50)
            .attr('fill', 'white')
            .attr('stroke', '#e2e8f0')
            .attr('stroke-width', 2)
            .style('filter', 'drop-shadow(0 2px 8px rgba(0,0,0,0.1))')

        // Compass directions
        const directions = [
            { label: 'N', x: 0, y: -30 },
            { label: 'E', x: 30, y: 0 },
            { label: 'S', x: 0, y: 30 },
            { label: 'W', x: -30, y: 0 }
        ]

        directions.forEach(dir => {
            compassGroup.append('text')
                .attr('x', dir.x)
                .attr('y', dir.y)
                .attr('text-anchor', 'middle')
                .attr('dominant-baseline', 'middle')
                .attr('font-size', dir.label === 'N' ? '16px' : '14px')
                .attr('font-weight', dir.label === 'N' ? 'bold' : 'normal')
                .attr('fill', dir.label === 'N' ? '#667eea' : '#718096')
                .text(dir.label)
        })

        // Wind direction arrow (based on wind data)
        if (data.windSpeed) {
            const windAngle = Math.random() * 360 // In real app, use actual wind direction

            compassGroup.append('line')
                .attr('x1', 0)
                .attr('y1', 0)
                .attr('x2', 0)
                .attr('y2', -20)
                .attr('stroke', '#f56565')
                .attr('stroke-width', 3)
                .attr('transform', `rotate(${windAngle})`)
                .attr('marker-end', 'url(#arrow)')

            // Define arrow marker
            svg.append('defs')
                .append('marker')
                .attr('id', 'arrow')
                .attr('markerWidth', 10)
                .attr('markerHeight', 10)
                .attr('refX', 5)
                .attr('refY', 3)
                .attr('orient', 'auto')
                .append('polygon')
                .attr('points', '0 0, 6 3, 0 6')
                .attr('fill', '#f56565')
        }

        // Add coordinates info
        const infoGroup = svg.append('g')
            .attr('transform', `translate(20, ${height - 80})`)

        infoGroup.append('rect')
            .attr('width', 180)
            .attr('height', 60)
            .attr('fill', 'white')
            .attr('rx', 8)
            .attr('stroke', '#e2e8f0')
            .attr('stroke-width', 2)
            .style('filter', 'drop-shadow(0 2px 8px rgba(0,0,0,0.1))')

        infoGroup.append('text')
            .attr('x', 10)
            .attr('y', 25)
            .attr('font-size', '12px')
            .attr('font-weight', '600')
            .attr('fill', '#2d3748')
            .text('Coordenadas')

        infoGroup.append('text')
            .attr('x', 10)
            .attr('y', 45)
            .attr('font-size', '11px')
            .attr('fill', '#718096')
            .text(`Lat: ${data.coordinates.lat.toFixed(4)}°`)

        infoGroup.append('text')
            .attr('x', 100)
            .attr('y', 45)
            .attr('font-size', '11px')
            .attr('fill', '#718096')
            .text(`Lon: ${data.coordinates.lon.toFixed(4)}°`)

        // Add scale indicator
        const scaleGroup = svg.append('g')
            .attr('transform', `translate(20, ${height - 20})`)

        scaleGroup.append('line')
            .attr('x1', 0)
            .attr('y1', 0)
            .attr('x2', 100)
            .attr('y2', 0)
            .attr('stroke', '#2d3748')
            .attr('stroke-width', 2)

        scaleGroup.append('line')
            .attr('x1', 0)
            .attr('y1', -5)
            .attr('x2', 0)
            .attr('y2', 5)
            .attr('stroke', '#2d3748')
            .attr('stroke-width', 2)

        scaleGroup.append('line')
            .attr('x1', 100)
            .attr('y1', -5)
            .attr('x2', 100)
            .attr('y2', 5)
            .attr('stroke', '#2d3748')
            .attr('stroke-width', 2)

        scaleGroup.append('text')
            .attr('x', 50)
            .attr('y', -10)
            .attr('text-anchor', 'middle')
            .attr('font-size', '10px')
            .attr('fill', '#2d3748')
            .text('10 km')

    }, [data])

    if (!data) {
        return <div className="no-data">Sem dados disponíveis</div>
    }

    return (
        <div className="weather-map">
            <div className="map-header">
                <h3 className="map-title">Mapa Meteorológico</h3>
                <div className="map-subtitle">{data.city}, {data.country}</div>
            </div>
            <svg ref={svgRef}></svg>
            <div className="map-footer">
                <div className="map-info">
                    <span className="info-icon">🌡️</span>
                    <span>{Math.round(data.temperature)}°C</span>
                </div>
                <div className="map-info">
                    <span className="info-icon">💨</span>
                    <span>{data.windSpeed} km/h</span>
                </div>
                <div className="map-info">
                    <span className="info-icon">💧</span>
                    <span>{data.humidity}%</span>
                </div>
            </div>
        </div>
    )
}

export default WeatherMap

