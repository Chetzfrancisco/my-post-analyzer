const loadAnalyzer = async () => {
    try {
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/posts"
        );

        if (!response.ok) {
            throw new Error("Could not load posts!");
        }

        const posts = await response.json();

        document.getElementById("totalPosts").textContent =
            posts.length;

        const longTitles = posts.filter((post) => {
            return post.title.length > 50;
        });
        
        let visiblePosts = 10;
        const postSearch = document.getElementById("postSearch");
        const loadMoreBtn = document.getElementById("loadMoreBtn");
        const sortPosts = document.getElementById("sortPosts");
        const postDetails = document.getElementById("postDetails");
        const postModal = document.getElementById("postModal");
        const modalDetails = document.getElementById("modalDetails");
        const closeModalBtn = document.getElementById("closeModalBtn");
        const searchCount = document.getElementById("searchCount");
        const clearSearchBtn = document.getElementById("clearSearchBtn");

        document.getElementById("longTitles").textContent =
            longTitles.length;

        const foundPost = posts.find((post) => {
            return post.id === 65;
        });

        document.getElementById("foundPost").textContent =
            foundPost ? foundPost.title : "Post not found";

        const totalIds = posts.reduce((sum, post) => {
            return sum + post.id;
        }, 0);

        document.getElementById("totalIds").textContent =
            totalIds;

        const displayPosts = (postsToDisplay) => {
            if (postsToDisplay.length === 0) {
                postDetails.innerHTML = `
                <p class="empty-message">No posts found! Try another keyword.</P>
                `;
                return;
            }
            postDetails.innerHTML = postsToDisplay.map((post)=> {
                return `
                <article class="post-card">
                <img src="https://picsum.photos/seed/post-${post.id}/600/350" alt="Image for post ${post.id}">
                    <h3>${post.title}</h3>
                    <p>${post.body}</p>
                    <small>post ID: ${post.id}</small>
                    <button class="view-details-btn" data-post-id="${post.id}">View Details</button>
                </article>
             `;
            })
            .join("");
        };
        postDetails.addEventListener("click", (event) => {
            const button = event.target.closest(".view-details-btn");
            if (!button) return;
            const postId = Number(button.dataset.postId);
            const selectedPost = posts.find((post) => post.id === postId);
            if (!selectedPost) return;
            modalDetails.innerHTML = `
            <h3>${selectedPost.title}</h3>
            <p>${selectedPost.body}</p>
            <p><strong>Post ID:</strong> ${selectedPost.id}</p>
            <p><strong>User ID:</strong> ${selectedPost.userId}</p>
            `;
            postModal.classList.add("active");
        });
        closeModalBtn.addEventListener("click", () => {
            postModal.classList.remove("active");
        });
        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape") {
                postModal.classList.remove("active");
            }
        });
        postModal.addEventListener("click", (event) => {
            if (event.target === postModal) {
                postModal.classList.remove("active");
            }
        });
        const updatePosts = () => {
            const searchTerm = postSearch.value.toLowerCase().trim();
            const sortOrder = sortPosts.value;
            const filteredPosts = posts.filter((post) => { 
                return post.title.toLowerCase().includes(searchTerm) || post.body.toLowerCase().includes(searchTerm);
            });
            searchCount.textContent = `Found ${filteredPosts.length} matching posts`;
            console.log("Search length:", searchTerm.length);
            console.log("First post matches:", posts[0].title.toLowerCase().includes(searchTerm));
            console.log("Filtered count:", filteredPosts.length);
            console.log("Posts loaded:", posts.length);
            console.log("Posts after filtering:", filteredPosts.length);
            console.log("Search term:", searchTerm);
            let sortedPosts = [...filteredPosts];
            if (sortOrder === "low") {
                sortedPosts.sort((a, b) => a.id - b.id);
            }
            if (sortOrder === "high") {
                sortedPosts.sort((a, b) => b.id - b.id);
            }
            if (sortOrder === "az") {
                sortedPosts.sort((a, b) => a.title.localeCompare(b.title));
            }
            displayPosts(sortedPosts.slice(0, visiblePosts));
            loadMoreBtn.disabled = visiblePosts >= filteredPosts.length;
            loadMoreBtn.textContent = loadMoreBtn.disabled ? "No More Posts" : "Load More Posts";
        };
        postSearch.addEventListener("input", () => {
            visiblePosts = 10;
            updatePosts();
        });
        sortPosts.addEventListener("change", () => {
            visiblePosts = 10;
            updatePosts();
        });
        loadMoreBtn.addEventListener("click", () => {
            visiblePosts += 10;
            updatePosts();
        });
        
        clearSearchBtn.addEventListener("click", () => {
            postSearch.value = "";
            visiblePosts = 10;
            updatePosts();
        });
        updatePosts();

    } catch (error) {
        console.error("Analyzer error:", error);

        document.getElementById("postDetails").textContent =
            "Could not load posts. Check your connection.";
    }
};

loadAnalyzer();