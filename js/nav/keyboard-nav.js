import { letterNav } from "./letter-nav.js";

export const sideBarTopicsAs = document.querySelectorAll('ul.topics > li a');
let letterFocusInitialized = false;
const mediaItemSelector = ':scope > .video-container, :scope > .short, :scope > .vid, :scope > .media-item';
const mediaContainerSelector = '.videos-collection > .videos-container, .videos-collection > .shorts-container';

export function initKeyboardNav() {
    if (letterFocusInitialized) return;
    letterFocusInitialized = true;
    sideBarTopicsAs.forEach(anchor => {
        anchor.addEventListener('focus', () => scrollTo(0, 0));
    });
    document.addEventListener('keydown', e => {
        if (isMediaNumberKey(e) && handleMediaNumberKey(e)) return;
        letterNav({ e });
    });
}

export function isMediaNumberKey(e) {
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey ||
        e.target?.closest?.('input, textarea, select, [contenteditable]:not([contenteditable="false"])')) {
        return false;
    }

    return /^[1-9]$/.test(e.key) ||
        Boolean(e.shiftKey && /^(Digit|Numpad)[1-9]$/.test(e.code || ''));
}

export function getNumberedMediaItems(containers, number) {
    const itemIndex = Number(number) - 1;
    if (!Number.isInteger(itemIndex) || itemIndex < 0) return [];

    return [...containers]
        .map(container => (container.mediaItems || [...container.querySelectorAll(mediaItemSelector)])[itemIndex])
        .filter(Boolean);
}

export function getNextMediaItem(mediaItems, activeElement, reverse = false) {
    if (mediaItems.length === 0) return null;

    const currentIndex = mediaItems.findIndex(item =>
        item === activeElement || item.contains?.(activeElement)
    );
    if (currentIndex === -1) return reverse ? mediaItems.at(-1) : mediaItems[0];

    const step = reverse ? -1 : 1;
    return mediaItems[(currentIndex + step + mediaItems.length) % mediaItems.length];
}

function getMediaNumber(e) {
    if (/^[1-9]$/.test(e.key)) return Number(e.key);
    const match = (e.code || '').match(/^(?:Digit|Numpad)([1-9])$/);
    return match ? Number(match[1]) : null;
}

function handleMediaNumberKey(e) {
    const mediaItems = getNumberedMediaItems(
        document.querySelectorAll(mediaContainerSelector),
        getMediaNumber(e)
    );
    const nextItem = getNextMediaItem(mediaItems, document.activeElement, e.shiftKey);
    if (!nextItem) return false;

    e.preventDefault();
    if (!nextItem.hasAttribute('tabindex')) nextItem.setAttribute('tabindex', '0');
    nextItem.focus();
    return true;
}
