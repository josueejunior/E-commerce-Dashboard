import { useEffect, useRef } from 'react'
import * as d3 from 'd3'
import './TemperatureChart.css'

const TemperatureChart = ({ data }) => {
    const svgRef = useRef()

    useEffect(() => {
        if (!data || data.length === 0) return

        // Clear previous chart
        d3.select(svgRef.current).selectAll('*').remove()

        // Set dimensions
        const margin = { top: 20, right: 30, bottom: 40, left: 50 }
        const width = svgRef.current.clientWidth - margin.left - margin.right
        const height = 300 - margin.top - margin.bottom

        // Create SVG
        const svg = d3.select(svgRef.current)
            .attr('width', width + margin.left + margin.right)
            .attr('height', height + margin.top + margin.bottom)
            .append('g')
            .attr('transform', `translate(${margin.left},${margin.top})`)

        // Create scales
        const xScale = d3.scalePoint()
            .domain(data.map(d => d.day))
            .range([0, width])
            .padding(0.5)

        const yScale = d3.scaleLinear()
            .domain([
                d3.min(data, d => Math.min(d.tempMin, d.tempMax)) - 5,
                d3.max(data, d => Math.max(d.tempMin, d.tempMax)) + 5
            ])
            .range([height, 0])

        // Create gradient
        const gradient = svg.append('defs')
            .append('linearGradient')
            .attr('id', 'line-gradient')
            .attr('x1', '0%')
            .attr('y1', '0%')
            .attr('x2', '0%')
            .attr('y2', '100%')

        gradient.append('stop')
            .attr('offset', '0%')
            .attr('stop-color', '#667eea')
            .attr('stop-opacity', 0.8)

        gradient.append('stop')
            .attr('offset', '100%')
            .attr('stop-color', '#764ba2')
            .attr('stop-opacity', 0.3)

        // Create area generator
        const area = d3.area()
            .x(d => xScale(d.day))
            .y0(d => yScale(d.tempMin))
            .y1(d => yScale(d.tempMax))
            .curve(d3.curveCardinal)

        // Create line generators
        const lineMax = d3.line()
            .x(d => xScale(d.day))
            .y(d => yScale(d.tempMax))
            .curve(d3.curveCardinal)

        const lineMin = d3.line()
            .x(d => xScale(d.day))
            .y(d => yScale(d.tempMin))
            .curve(d3.curveCardinal)

        // Add area
        svg.append('path')
            .datum(data)
            .attr('class', 'area')
            .attr('d', area)
            .attr('fill', 'url(#line-gradient)')

        // Add max temperature line
        svg.append('path')
            .datum(data)
            .attr('class', 'line line-max')
            .attr('d', lineMax)
            .attr('fill', 'none')
            .attr('stroke', '#667eea')
            .attr('stroke-width', 3)

        // Add min temperature line
        svg.append('path')
            .datum(data)
            .attr('class', 'line line-min')
            .attr('d', lineMin)
            .attr('fill', 'none')
            .attr('stroke', '#764ba2')
            .attr('stroke-width', 3)

        // Add max temperature points
        svg.selectAll('.dot-max')
            .data(data)
            .enter()
            .append('circle')
            .attr('class', 'dot dot-max')
            .attr('cx', d => xScale(d.day))
            .attr('cy', d => yScale(d.tempMax))
            .attr('r', 5)
            .attr('fill', '#667eea')
            .attr('stroke', 'white')
            .attr('stroke-width', 2)

        // Add min temperature points
        svg.selectAll('.dot-min')
            .data(data)
            .enter()
            .append('circle')
            .attr('class', 'dot dot-min')
            .attr('cx', d => xScale(d.day))
            .attr('cy', d => yScale(d.tempMin))
            .attr('r', 5)
            .attr('fill', '#764ba2')
            .attr('stroke', 'white')
            .attr('stroke-width', 2)

        // Add max temperature labels
        svg.selectAll('.label-max')
            .data(data)
            .enter()
            .append('text')
            .attr('class', 'temp-label')
            .attr('x', d => xScale(d.day))
            .attr('y', d => yScale(d.tempMax) - 10)
            .attr('text-anchor', 'middle')
            .attr('fill', '#667eea')
            .attr('font-size', '12px')
            .attr('font-weight', 'bold')
            .text(d => `${Math.round(d.tempMax)}°`)

        // Add min temperature labels
        svg.selectAll('.label-min')
            .data(data)
            .enter()
            .append('text')
            .attr('class', 'temp-label')
            .attr('x', d => xScale(d.day))
            .attr('y', d => yScale(d.tempMin) + 20)
            .attr('text-anchor', 'middle')
            .attr('fill', '#764ba2')
            .attr('font-size', '12px')
            .attr('font-weight', 'bold')
            .text(d => `${Math.round(d.tempMin)}°`)

        // Add X axis
        svg.append('g')
            .attr('class', 'x-axis')
            .attr('transform', `translate(0,${height})`)
            .call(d3.axisBottom(xScale))
            .selectAll('text')
            .style('font-size', '12px')

        // Add Y axis
        svg.append('g')
            .attr('class', 'y-axis')
            .call(d3.axisLeft(yScale).ticks(5))
            .selectAll('text')
            .style('font-size', '12px')

        // Add Y axis label
        svg.append('text')
            .attr('transform', 'rotate(-90)')
            .attr('y', 0 - margin.left)
            .attr('x', 0 - (height / 2))
            .attr('dy', '1em')
            .style('text-anchor', 'middle')
            .style('font-size', '12px')
            .style('fill', '#718096')
            .text('Temperatura (°C)')

        // Add legend
        const legend = svg.append('g')
            .attr('transform', `translate(${width - 150}, 0)`)

        legend.append('line')
            .attr('x1', 0)
            .attr('x2', 20)
            .attr('y1', 0)
            .attr('y2', 0)
            .attr('stroke', '#667eea')
            .attr('stroke-width', 3)

        legend.append('text')
            .attr('x', 25)
            .attr('y', 5)
            .style('font-size', '12px')
            .text('Máxima')

        legend.append('line')
            .attr('x1', 0)
            .attr('x2', 20)
            .attr('y1', 20)
            .attr('y2', 20)
            .attr('stroke', '#764ba2')
            .attr('stroke-width', 3)

        legend.append('text')
            .attr('x', 25)
            .attr('y', 25)
            .style('font-size', '12px')
            .text('Mínima')

    }, [data])

    if (!data || data.length === 0) {
        return <div className="no-data">Sem dados disponíveis</div>
    }

    return (
        <div className="temperature-chart">
            <svg ref={svgRef}></svg>
        </div>
    )
}

export default TemperatureChart

