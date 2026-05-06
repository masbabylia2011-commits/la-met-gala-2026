const canvas = document.getElementById('frame-canvas');
const context = canvas.getContext('2d');

const frameCount = 33;
const currentFrame = index => (
  `../img/video de la met fotograma/ezgif-frame-${index.toString().padStart(3, '0')}.jpg`
);

const images = [];
const animationData = {
  frame: 0
};

// Preload images
for (let i = 1; i <= frameCount; i++) {
  const img = new Image();
  img.src = currentFrame(i);
  images.push(img);
}

// Initial draw
images[0].onload = () => {
    render();
};

function render() {
    context.clearRect(0, 0, canvas.width, canvas.height);
    const img = images[animationData.frame];
    
    if (img) {
        // High quality: match natural dimensions
        if (canvas.width !== img.naturalWidth) {
            canvas.width = img.naturalWidth;
            canvas.height = img.naturalHeight;
        }
        context.drawImage(img, 0, 0);
    }
}

// Refined Scroll Logic for "Drama" section
const dramaSection = document.getElementById('drama');

window.addEventListener('scroll', () => {
    const rect = dramaSection.getBoundingClientRect();
    const windowHeight = window.innerHeight;
    
    // Calculate progress based on the section's visibility in the viewport
    // We start animation when the section enters from bottom and finish when it exits top
    // To make it "slower", we can expand the range or add a smoothing factor
    
    const startTrigger = rect.top - windowHeight; // Section starts appearing
    const endTrigger = rect.bottom; // Section fully disappears
    
    // Progress from 0 (bottom of screen) to 1 (top of screen)
    let progress = -rect.top / (rect.height - windowHeight);
    
    // Clamp progress
    progress = Math.max(0, Math.min(1, progress));
    
    // Slow down: we can use a smaller multiplier or just the raw progress
    // The previous implementation used a huge 250vh wrapper, now it's just the section height.
    // If the section is short, the animation will be fast. 
    // To make it "normal/slow", we'll track the scroll position more precisely.
    
    const frameIndex = Math.min(
        frameCount - 1,
        Math.floor(progress * frameCount)
    );
    
    if (animationData.frame !== frameIndex) {
        animationData.frame = frameIndex;
        requestAnimationFrame(render);
    }
});

// Team Showcase Hover Interactions
document.addEventListener('DOMContentLoaded', function() {
    const photoCards = document.querySelectorAll('.photo-card');
    const memberRows = document.querySelectorAll('.member-row');
    
    function setHoveredMember(memberId) {
        // Reset all states
        photoCards.forEach(card => {
            card.classList.remove('active', 'dimmed');
        });
        memberRows.forEach(row => {
            row.classList.remove('active', 'dimmed');
        });
        
        if (memberId) {
            // Set active states
            const activePhoto = document.querySelector(`.photo-card[data-member="${memberId}"]`);
            const activeRow = document.querySelector(`.member-row[data-member="${memberId}"]`);
            
            if (activePhoto) activePhoto.classList.add('active');
            if (activeRow) activeRow.classList.add('active');
            
            // Dim others
            photoCards.forEach(card => {
                if (!card.classList.contains('active')) {
                    card.classList.add('dimmed');
                }
            });
            memberRows.forEach(row => {
                if (!row.classList.contains('active')) {
                    row.classList.add('dimmed');
                }
            });
        }
    }
    
    // Add hover events to photo cards
    photoCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            setHoveredMember(card.dataset.member);
        });
        
        card.addEventListener('mouseleave', () => {
            setHoveredMember(null);
        });
    });
    
    // Add hover events to member rows
    memberRows.forEach(row => {
        row.addEventListener('mouseenter', () => {
            setHoveredMember(row.dataset.member);
        });
        
        row.addEventListener('mouseleave', () => {
            setHoveredMember(null);
        });
    });
});
