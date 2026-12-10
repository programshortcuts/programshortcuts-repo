import test from 'node:test';
import assert from 'node:assert/strict';

globalThis.document = {
    querySelector: () => null,
    querySelectorAll: () => [],
};

const {
    getNextMediaItem,
    getNumberedMediaItems,
    isMediaNumberKey,
} = await import('../js/nav/keyboard-nav.js');

const firstShort = { name: 'Mac short 01' };
const secondShort = { name: 'Mac short 02' };
const firstVideo = { name: 'YouTube video 01' };
const secondVideo = { name: 'Mac video 01' };
const containers = [
    { mediaItems: [firstShort, secondShort] },
    { mediaItems: [firstVideo] },
    { mediaItems: [secondVideo] },
];

test('recognizes number keys 1 through 9 for media navigation', () => {
    assert.equal(isMediaNumberKey({ key: '1', metaKey: false, ctrlKey: false, altKey: false }), true);
    assert.equal(isMediaNumberKey({ key: '9', metaKey: false, ctrlKey: false, altKey: false }), true);
    assert.equal(isMediaNumberKey({ key: '0', metaKey: false, ctrlKey: false, altKey: false }), false);
    assert.equal(isMediaNumberKey({ key: '12', metaKey: false, ctrlKey: false, altKey: false }), false);
    assert.equal(isMediaNumberKey({ key: 'a', metaKey: false, ctrlKey: false, altKey: false }), false);
    assert.equal(isMediaNumberKey({ key: '1', metaKey: true, ctrlKey: false, altKey: false }), false);
});

test('maps a number to that ordinal media item in every collection', () => {
    assert.deepEqual(getNumberedMediaItems(containers, 1), [firstShort, firstVideo, secondVideo]);
    assert.deepEqual(getNumberedMediaItems(containers, 2), [secondShort]);
    assert.deepEqual(getNumberedMediaItems(containers, 3), []);
});

test('repeated number presses cycle through matching items across collections', () => {
    const firstItems = getNumberedMediaItems(containers, 1);
    assert.equal(getNextMediaItem(firstItems, null), firstShort);
    assert.equal(getNextMediaItem(firstItems, firstShort), firstVideo);
    assert.equal(getNextMediaItem(firstItems, firstVideo), secondVideo);
    assert.equal(getNextMediaItem(firstItems, secondVideo), firstShort);
});

test('Shift cycles matching items backward', () => {
    const firstItems = getNumberedMediaItems(containers, 1);
    assert.equal(getNextMediaItem(firstItems, null, true), secondVideo);
    assert.equal(getNextMediaItem(firstItems, firstShort, true), secondVideo);
});
