/**
 * Type definitions for the full-page scroll microsite
 */

export interface SectionElement extends HTMLElement {
    id: string;
}

export interface TouchState {
    startY: number;
    startTime: number;
}
