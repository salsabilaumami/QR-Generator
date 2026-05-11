Vue.createApp({
    data() {
        return {
            currentTime: new Date().toLocaleTimeString()
        }
    },

    mounted() {
        setInterval(() => {
            this.currentTime = new Date().toLocaleTimeString();
        }, 1000);
    }
}).mount('#vue-app');