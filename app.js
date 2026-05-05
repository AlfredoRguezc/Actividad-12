const { createApp } = Vue;

const app = createApp({
    data() {
        return {
            chuck: [
                { value: "Chuck Norris can skydive into outer space." },
                { value: "The chief export of Chuck Norris is pain." },
                { value: "Chuck Norris doesn't read books. He stares them down until he gets the information he wants." },
                { value: "Time waits for no man. Unless that man is Chuck Norris." },
                { value: "If you spell Chuck Norris in Scrabble, you win. Forever." }
            ]
        };
    }
});

app.component('joke-item', {
    props: ['value'],
    template: `<li>{{ value }}</li>`
});

app.mount('#app');
