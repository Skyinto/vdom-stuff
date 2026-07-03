function reactVal(initialValue) {
    let value = initialValue;
    const subscribers = [];
    function get() {
        return value;
    }
    function set(newVal) {
        if (value !== newVal) {
            value = newVal;
            subscribers.forEach(n => n());
        }
    }

    function subscribe(subr) {
        subr()
        subscribers.push(subr)
    }
    return {
        get,
        set,
        subscribe
    }
}

const reactiveElements = document.querySelectorAll('[data-reactive]');

reactiveElements.forEach(el => {
    const name = el.dataset.name;
    const value = reactVal(null);
    value.subscribe(() => {
        el.textContent = value.get();
    })

    el.addEventListener('input', e => {
        value.set(e.target.value);
    })
})