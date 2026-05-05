const { createApp } = Vue;

const app = createApp({
    data() {
        return {
            chuck: [
                {
                    icon_url: "imagen.jpg",
                    value: "Chuck Norris can skydive into outer space."
                },
                {
                    icon_url: "imagen.jpg",
                    value: "The chief export of Chuck Norris is pain."
                },
                {
                    icon_url: "imagen.jpg",
                    value: "Chuck Norris doesn't read books. He stares them down until he gets the information he wants."
                },
                {
                    icon_url: "imagen.jpg",
                    value: "Time waits for no man. Unless that man is Chuck Norris."
                },
                {
                    icon_url: "imagen.jpg",
                    value: "If you spell Chuck Norris in Scrabble, you win. Forever."
                }
            ]
        };
    }
});

app.component('chuck-card', {
    props: ['icon_url', 'value'],
    template: `
        <div class="col-12 col-md-4">
            <div class="card h-100 shadow-sm">
                <img :src="icon_url" class="card-img-top p-3" alt="Chuck Norris">
                <div class="card-body">
                    <p class="card-text">{{ value }}</p>
                </div>
            </div>
        </div>
    `
});

app.mount('#app');
