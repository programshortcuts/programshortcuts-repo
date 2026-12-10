export function getFocusZone(e){
    if (e.target.closest('.media-collection-container') && 
        (e.target.classList.contains('videos-container') || e.target.classList.contains('shorts-container'))
    ) {
        return 'mediaContainer';
    }
    
    if (!e.target.classList.contains('shorts-container') 
        || !e.target.classList.contains('videos-container')) {
        // Fallback logic to traverse up the DOM tree
        let currentTarget = e.target;
        while(currentTarget && currentTarget !== document.body) {
            if (currentTarget.classList.contains('shorts-container') || currentTarget.classList.contains('videos-container')) {
                return 'mediaContainer';
            }
            currentTarget = currentTarget.parentElement;
        }
        return 'defaultFocus';
    }
    return 'defaultFocus';
}