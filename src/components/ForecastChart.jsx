import { useEffect, useRef } from 'react'
import * as d3 from 'd3'
import './ForecastChart.css'

const ForecastChart = ({ data }) => {
    const svgRef = useRef()

    useEffect(() => {
        if (!data || data.length === 0) return

        // Clear previous chart
        d3.select(svgRef.current).selectAll('*').remove()

        // Set dimensions
        const margin = { top: 30, right: 30, bottom: 80, left: 50 }
        const width = svgRef.current.clientWidth - margin.left - margin.right
        const height = 350 - margin.top - margin.bottom

        // Create SVG
        const svg = d3.select(svgRef.current)
            .attr('width', width + margin.left + margin.right)
            .attr('height', height + margin.top + margin.bottom)
            .append('g')
            .attr('transform', `translate(${margin.left},${margin.top})`)

        // Create scales
        const xScale = d3.scaleBand()
            .domain(data.map(d => d.day))
            .range([0, width])
            .padding(0.3)

        const yScale = d3.scaleLinear()
            .domain([0, d3.max(data, d => d.tempMax) + 5])
            .range([height, 0])

        // Create color scale
        const colorScale = d3.scaleLinear()
            .domain([d3.min(data, d => d.temp), d3.max(data, d => d.temp)])
            .range(['#764ba2', '#667eea'])

        // Add bars
        const bars = svg.selectAll('.bar')
            .data(data)
            .enter()
            .append('rect')
            .attr('class', 'bar')
            .attr('x', d => xScale(d.day))
            .attr('width', xScale.bandwidth())
            .attr('y', height)
            .attr('height', 0)
            .attr('fill', d => colorScale(d.temp))
            .attr('rx', 8)

        // Animate bars
        bars.transition()
            .duration(800)
            .delay((d, i) => i * 100)
            .attr('y', d => yScale(d.tempMax))
            .attr('height', d => height - yScale(d.tempMax))

        // Add hover effect
        bars.on('mouseenter', function (event, d) {
            d3.select(this)
                .transition()
                .duration(200)
                .attr('opacity', 0.7)
                .attr('stroke', '#2d3748')
                .attr('stroke-width', 2)

            // Show tooltip
            const tooltip = svg.append('g')
                .attr('class', 'tooltip')
                .attr('transform', `translate(${xScale(d.day) + xScale.bandwidth() / 2}, ${yScale(d.tempMax) - 60})`)

            tooltip.append('rect')
                .attr('x', -60)
                .attr('y', 0)
                .attr('width', 120)
                .attr('height', 50)
                .attr('fill', 'white')
                .attr('stroke', '#e2e8f0')
                .attr('stroke-width', 2)
                .attr('rx', 8)
                .style('filter', 'drop-shadow(0 4px 6px rgba(0,0,0,0.1))')

            tooltip.append('text')
                .attr('x', 0)
                .attr('y', 20)
                .attr('text-anchor', 'middle')
                .attr('font-weight', 'bold')
                .attr('fill', '#2d3748')
                .text(`${d.conditionIcon} ${d.condition}`)

            tooltip.append('text')
                .attr('x', 0)
                .attr('y', 38)
                .attr('text-anchor', 'middle')
                .attr('font-size', '12px')
                .attr('fill', '#718096')
                .text(`${Math.round(d.tempMin)}° - ${Math.round(d.tempMax)}°C`)
        })

        bars.on('mouseleave', function () {
            d3.select(this)
                .transition()
                .duration(200)
                .attr('opacity', 1)
                .attr('stroke', 'none')

            svg.selectAll('.tooltip').remove()
        })

        // Add temperature labels on top of bars
        svg.selectAll('.temp-label')
            .data(data)
            .enter()
            .append('text')
            .attr('class', 'temp-label')
            .attr('x', d => xScale(d.day) + xScale.bandwidth() / 2)
            .attr('y', d => yScale(d.tempMax) - 5)
            .attr('text-anchor', 'middle')
            .attr('font-size', '14px')
            .attr('font-weight', 'bold')
            .attr('fill', '#2d3748')
            .attr('opacity', 0)
            .text(d => `${Math.round(d.tempMax)}°`)
            .transition()
            .duration(800)
            .delay((d, i) => i * 100 + 400)
            .attr('opacity', 1)

        // Add weather icons below bars
        svg.selectAll('.weather-icon')
            .data(data)
            .enter()
            .append('text')
            .attr('class', 'weather-icon')
            .attr('x', d => xScale(d.day) + xScale.bandwidth() / 2)
            .attr('y', height + 25)
            .attr('text-anchor', 'middle')
            .attr('font-size', '24px')
            .text(d => d.conditionIcon)

        // Add day labels
        svg.selectAll('.day-label')
            .data(data)
            .enter()
            .append('text')
            .attr('class', 'day-label')
            .attr('x', d => xScale(d.day) + xScale.bandwidth() / 2)
            .attr('y', height + 50)
            .attr('text-anchor', 'middle')
            .attr('font-size', '12px')
            .attr('font-weight', '600')
            .attr('fill', '#2d3748')
            .text(d => d.day)

        // Add Y axis
        svg.append('g')
            .attr('class', 'y-axis')
            .call(d3.axisLeft(yScale).ticks(5))
            .selectAll('text')
            .style('font-size', '12px')
            .style('fill', '#718096')

        // Style Y axis
        svg.select('.y-axis')
            .selectAll('line, path')
            .style('stroke', '#e2e8f0')

        // Add Y axis label
        svg.append('text')
            .attr('transform', 'rotate(-90)')
            .attr('y', 0 - margin.left)
            .attr('x', 0 - (height / 2))
            .attr('dy', '1em')
            .style('text-anchor', 'middle')
            .style('font-size', '12px')
            .style('fill', '#718096')
            .text('Temperatura Máxima (°C)')

        // Add grid lines
        svg.selectAll('.grid-line')
            .data(yScale.ticks(5))
            .enter()
            .append('line')
            .attr('class', 'grid-line')
            .attr('x1', 0)
            .attr('x2', width)
            .attr('y1', d => yScale(d))
            .attr('y2', d => yScale(d))
            .attr('stroke', '#f7fafc')
            .attr('stroke-width', 1)
            .attr('stroke-dasharray', '4,4')

    }, [data])

    if (!data || data.length === 0) {
        return <div className="no-data">Sem dados disponíveis</div>
    }

    return (
        <div className="forecast-chart">
            <svg ref={svgRef}></svg>
        </div>
    )
}

export default ForecastChart

