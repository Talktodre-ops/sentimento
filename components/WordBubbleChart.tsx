import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { WordFrequency } from '../types';

interface WordBubbleChartProps {
  data: WordFrequency[];
}

export const WordBubbleChart: React.FC<WordBubbleChartProps> = ({ data }) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!svgRef.current || !containerRef.current || data.length === 0) return;

    const width = containerRef.current.clientWidth;
    const height = 400; // Fixed height

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove(); // Clear previous render

    // Transform data for hierarchy
    const root = d3.hierarchy({ children: data } as any)
      .sum((d: any) => d.value);

    // Create pack layout
    const pack = d3.pack()
      .size([width, height])
      .padding(5);

    const nodes = pack(root).leaves();

    // Color scales based on sentiment type
    const colorScale = (sentiment: string) => {
        switch(sentiment) {
            case 'positive': return '#4ade80'; // Green-400
            case 'negative': return '#f87171'; // Red-400
            default: return '#94a3b8'; // Slate-400
        }
    };

    const g = svg.append("g");

    const leaf = g.selectAll("g")
      .data(nodes)
      .join("g")
      .attr("transform", d => `translate(${d.x + 1},${d.y + 1})`);

    // Bubbles
    leaf.append("circle")
      .attr("r", d => d.r)
      .attr("fill", (d: any) => colorScale(d.data.sentiment))
      .attr("fill-opacity", 0.7)
      .attr("stroke", "#fff")
      .attr("stroke-width", 2);

    // Text labels
    leaf.append("text")
      .attr("text-anchor", "middle")
      .attr("dy", ".3em")
      .style("font-size", d => `${Math.min(d.r / 2, 14)}px`) // Dynamic font size
      .style("font-weight", "600")
      .style("fill", "#fff")
      .style("pointer-events", "none")
      .text((d: any) => d.r > 15 ? d.data.text.substring(0, d.r / 3) : "");

    // Tooltip behavior (simple title)
    leaf.append("title")
      .text((d: any) => `${d.data.text}\nFrequency: ${d.data.value}\nSentiment: ${d.data.sentiment}`);

  }, [data]);

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-full flex flex-col" ref={containerRef}>
      <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
        <span className="material-icons mr-2 text-indigo-600">cloud</span>
        Topic Frequency
      </h2>
      <div className="flex-grow flex items-center justify-center overflow-hidden">
        <svg ref={svgRef} width="100%" height="400" className="w-full h-full" />
      </div>
    </div>
  );
};
