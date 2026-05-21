import "../components/likebutton.js";


type LikedEvent = CustomEvent<{ count: number }>;

const likeButton = document.querySelector("like-button");

const status = document.querySelector("#status");

likeButton?.addEventListener(
    "liked",
    (event: Event) => {
        if (!status) return;

        console.log(event);
        const count = (event as LikedEvent).detail.count;
        status.textContent = `Liked ${count} times!`;
    }
)
