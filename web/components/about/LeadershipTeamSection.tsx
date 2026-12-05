'use client';

import Image from 'next/image';
import { ChevronLeft, ChevronRight, Linkedin, Pause, Play } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import gowthaman from '@/public/Team/gowthaman.jpg';
import harini from '@/public/Team/Harini.jpg';
import gokul from '@/public/Team/gokul.jpg';
import kirubha from '@/public/Team/kirubha.png';
import dharani from '@/public/Team/dharani.jpg';

const leaders = [
  { name: 'Gowthaman C', shape: 'lobed', image: gowthaman, linkedin: 'https://linkedin.com/in/gowthamanc18' },
  { name: 'Harini S', shape: 'arch', image: harini, linkedin: 'https://www.linkedin.com/in/harini-subramaniam-21b192226/' },
  { name: 'Gokulasigamani N', shape: 'oval', featured: true, image: gokul, linkedin: 'https://linkedin.com/in/gokulasigamani' },
  { name: 'Kirubhasan', shape: 'shield', image: kirubha, linkedin: 'https://linkedin.com/in/kirubhasanm' },
  { name: 'Dharani S.D', shape: 'petal', image: dharani, linkedin: 'https://linkedin.com/in/dharani-subramaniam-645b07358/' },
];
const mobileLeaders = [...leaders.filter((leader) => leader.featured), ...leaders.filter((leader) => !leader.featured)];
const scrollInterval = 4200;

function scrollTeam(row: HTMLUListElement, direction: -1 | 1) {
  const cards = Array.from(row.children).filter((child): child is HTMLElement => child instanceof HTMLElement);
  const first = cards[0];
  if (!first) return;

  const end = Math.max(0, row.scrollWidth - row.clientWidth);
  const stops = cards.map((card) => Math.min(end, card.offsetLeft - first.offsetLeft));
  const destination = direction === 1
    ? stops.find((stop) => stop > row.scrollLeft + 2)
    : stops.reverse().find((stop) => stop < row.scrollLeft - 2);

  if (destination !== undefined) row.scrollTo({ left: destination });
}

export default function LeadershipTeamSection() {
  const rowRef = useRef<HTMLUListElement>(null);
  const lastInteraction = useRef(0);
  const [edges, setEdges] = useState({ start: true, end: false });
  const [mobile, setMobile] = useState(false);
  const [motionAllowed, setMotionAllowed] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const mobileQuery = window.matchMedia('(max-width: 47rem)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: no-preference)');
    const updatePreferences = () => {
      setMobile(mobileQuery.matches);
      setMotionAllowed(motionQuery.matches);
    };

    updatePreferences();
    mobileQuery.addEventListener('change', updatePreferences);
    motionQuery.addEventListener('change', updatePreferences);
    return () => {
      mobileQuery.removeEventListener('change', updatePreferences);
      motionQuery.removeEventListener('change', updatePreferences);
    };
  }, []);

  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;

    function updateEdges() {
      if (!row) return;
      setEdges({
        start: row.scrollLeft <= 2,
        end: row.scrollLeft + row.clientWidth >= row.scrollWidth - 2,
      });
    }

    updateEdges();
    row.addEventListener('scroll', updateEdges, { passive: true });
    const observer = new ResizeObserver(updateEdges);
    observer.observe(row);
    return () => {
      row.removeEventListener('scroll', updateEdges);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const row = rowRef.current;
    if (!row || !mobile || !motionAllowed || paused) return;

    let direction: -1 | 1 = 1;
    const timer = window.setInterval(() => {
      const bounds = row.getBoundingClientRect();
      if (document.hidden || bounds.bottom <= 0 || bounds.top >= window.innerHeight ||
          row.matches(':focus-within') || Date.now() - lastInteraction.current < scrollInterval) return;

      if (row.scrollLeft <= 2) direction = 1;
      else if (row.scrollLeft + row.clientWidth >= row.scrollWidth - 2) direction = -1;
      scrollTeam(row, direction);
    }, scrollInterval);

    return () => window.clearInterval(timer);
  }, [mobile, motionAllowed, paused]);

  function scrollManually(direction: -1 | 1) {
    lastInteraction.current = Date.now();
    if (rowRef.current) scrollTeam(rowRef.current, direction);
  }

  return (
    <section id="about-team" className="about-team" aria-labelledby="about-team-title">
      <div className="about-shell about-team-intro">
        <h2 id="about-team-title">Meet our founding team</h2>
        <p>The people who started Sunajo and guide the work we do today.</p>
      </div>
      <ul id="about-team-portraits" ref={rowRef} className="about-shell about-team-grid" onPointerDown={() => { lastInteraction.current = Date.now(); }}>
        {(mobile ? mobileLeaders : leaders).map(({ name, image, linkedin, featured, shape }) => (
          <li key={name} data-featured={featured} data-portrait-shape={shape}>
            <a className="about-team-card" href={linkedin} aria-label={name + ', founding member, on LinkedIn'}>
              <div className="about-portrait">
                <Image src={image} alt="" fill sizes="(max-width: 752px) 68vw, (max-width: 960px) 30vw, 19vw" />
              </div>
              <div className="about-team-caption">
                <h3>{name}</h3>
                <p>Founding member</p>
                <Linkedin aria-hidden="true" size={17} strokeWidth={1.75} />
              </div>
            </a>
          </li>
        ))}
      </ul>
      <div className="about-team-controls">
        <button type="button" aria-label="Previous team member" aria-controls="about-team-portraits" disabled={edges.start} onClick={() => scrollManually(-1)}>
          <ChevronLeft aria-hidden="true" size={20} />
        </button>
        {motionAllowed && (
          <button type="button" aria-label={paused ? 'Play team slideshow' : 'Pause team slideshow'} aria-controls="about-team-portraits" onClick={() => setPaused(!paused)}>
            {paused ? <Play aria-hidden="true" size={17} /> : <Pause aria-hidden="true" size={17} />}
          </button>
        )}
        <button type="button" aria-label="Next team member" aria-controls="about-team-portraits" disabled={edges.end} onClick={() => scrollManually(1)}>
          <ChevronRight aria-hidden="true" size={20} />
        </button>
      </div>
    </section>
  );
}
