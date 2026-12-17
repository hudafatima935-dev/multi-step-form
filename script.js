
// Get HTML Elements
const dropArea = document.getElementById("drop-area");
const fileInput = document.getElementById("file-input");
const browseBtn = document.getElementById("browse-btn");
const imageList = document.getElementById("image-list");
const errorMessage = document.getElementById("error-message");


// Browse Files Button
browseBtn.addEventListener("click", () => {
    fileInput.click();
});


// Select Files
fileInput.addEventListener("change", (event) => {
    handleFiles(event.target.files);
});


// Handle Selected Files
function handleFiles(files) {

    errorMessage.textContent = "";

    Array.from(files).forEach(file => {

        // Check File Type
        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/gif"
        ];

        if (!allowedTypes.includes(file.type)) {
            errorMessage.textContent =
                "Invalid file! Please select JPG, PNG or GIF images.";
            return;
        }

        // Read Image File
        const reader = new FileReader();

        reader.onload = function (event) {

            // Create Image Preview
            const image = document.createElement("img");

            image.src = event.target.result;


            // Save image in localStorage
            const savedImages = JSON.parse(
                localStorage.getItem("uploadedImages")
            ) || [];

            savedImages.push({
                name: file.name,
                image: event.target.result
            });

            try {
                localStorage.setItem(
                    "uploadedImages",
                    JSON.stringify(savedImages)
                );
            } catch (error) {
                errorMessage.textContent =
                    "Storage is full. Please use a smaller image.";
            }

            image.alt = file.name;


            // Create Image Card
            const imageCard = document.createElement("div");

            imageCard.classList.add("image-card");

            // Add Image
            imageCard.appendChild(image);

            // Create Progress Container
            const progressContainer = document.createElement("div");

            progressContainer.classList.add("progress-container");

            // Create Progress Bar
            const progressBar = document.createElement("div");

            progressBar.classList.add("progress-bar");

            // Create Progress Text
            const progressText = document.createElement("p");

            progressText.classList.add("progress-text");

            progressText.textContent = "Uploading... 0%";

            // Add Progress Elements
            progressContainer.appendChild(progressBar);

            imageCard.appendChild(progressContainer);

            imageCard.appendChild(progressText);


            // Add Image Name
            const imageName = document.createElement("p");

            imageName.textContent = file.name;

            imageCard.appendChild(imageName);

            // Display Image
            imageList.appendChild(imageCard);


            // Simulate Upload Progress
            let progress = 0;

            const uploadInterval = setInterval(() => {

                progress += 10;

                progressBar.style.width = progress + "%";

                progressText.textContent = "Uploading... " + progress + "%";

                if (progress >= 100) {

                    clearInterval(uploadInterval);

                    progressText.textContent = "Upload Complete ✓";

                    progressText.classList.add("completed");

                }

            }, 200);

        };

        reader.readAsDataURL(file);

    });

    // Reset input so the same file can be selected again
    fileInput.value = "";
}


// Drag Over Event
dropArea.addEventListener("dragover", (event) => {

    event.preventDefault();

    dropArea.classList.add("drag-over");

});


// Drag Leave Event
dropArea.addEventListener("dragleave", () => {

    dropArea.classList.remove("drag-over");

});


// Drop Event
dropArea.addEventListener("drop", (event) => {

    event.preventDefault();

    dropArea.classList.remove("drag-over");

    const files = event.dataTransfer.files;

    handleFiles(files);

});

// Restore Previously Uploaded Images
function restoreImages() {

    const savedImages = JSON.parse(
        localStorage.getItem("uploadedImages")
    ) || [];

    savedImages.forEach(savedImage => {

        // Create Image
        const image = document.createElement("img");

        image.src = savedImage.image;
        image.alt = savedImage.name;

        // Create Image Card
        const imageCard = document.createElement("div");

        imageCard.classList.add("image-card");

        imageCard.appendChild(image);

        // Create Completed Progress Bar
        const progressContainer = document.createElement("div");

        progressContainer.classList.add("progress-container");

        const progressBar = document.createElement("div");

        progressBar.classList.add("progress-bar");

        progressBar.style.width = "100%";

        progressContainer.appendChild(progressBar);

        imageCard.appendChild(progressContainer);

        // Show Completed Status
        const progressText = document.createElement("p");

        progressText.classList.add("progress-text", "completed");

        progressText.textContent = "Upload Complete ✓";

        imageCard.appendChild(progressText);

        // Show Image Name
        const imageName = document.createElement("p");

        imageName.textContent = savedImage.name;

        imageCard.appendChild(imageName);

        imageList.appendChild(imageCard);

    });
}

// Load Images When Website Opens
restoreImages();
