const loadingScreen =
            document.getElementById("loadingScreen");

        let loadingFinished = false;


        function finishLoading() {

            if (loadingFinished) return;

            loadingFinished = true;

            loadingScreen.classList.add("loaded");

            document.body.classList.remove("is-loading");

            setTimeout(() => {

                loadingScreen.remove();

            }, 300);

        }


        /* 等待当前设备对应的首张图片 */

        const firstImage =
            document.querySelector(".image-01 img");


        async function preparePage() {

            try {

                if (firstImage) {

                    if (!firstImage.complete) {

                        await new Promise(resolve => {

                            firstImage.addEventListener(
                                "load",
                                resolve,
                                { once: true }
                            );

                            firstImage.addEventListener(
                                "error",
                                resolve,
                                { once: true }
                            );

                            if (firstImage.complete) {
                                resolve();
                            }

                        });

                    }

                    if (
                        firstImage.naturalWidth &&
                        typeof firstImage.decode === "function"
                    ) {

                        await firstImage.decode();

                    }

                }

            } catch (error) {

                console.warn("Image loading:", error);

            }

            if (document.fonts) await document.fonts.ready;
            finishLoading();

        }


        /* 没有最短等待时间 */

        preparePage();


        /* 最长等待时间保护 */

        setTimeout(finishLoading, 8000);
