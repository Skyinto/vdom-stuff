//Proxies
// const v = {
//   n1:12,
//   n2:12
// }
// const prox = new Proxy(v, {
//   set(target,key,value){
//     console.log(`Key: ${key} to ${value}`);
//     target[key] = value*value;
//     render();
//     return true;
//   },
//   get(target,prop){
//     return prop in target ? target[prop]*2 : "doesnt exist"
//   }

// })

// function render(){
//   console.log(`This is truth: ${prox.n1 * prox.n2}`)
// }

// prox.n1 = 13;
// prox.n1 = 12;
// console.log(prox.n1);
// prox.n2 = 4;

//depency tracking

let activeEffect = null;

const targetMap = new WeakMap();

function track(target, key) {
    console.log(target, key)

    if (!activeEffect) return;
    let depsMap = targetMap.get(target);
    if (!depsMap) {
        targetMap.set(target, (depsMap = new Map()));
    }
    let dep = depsMap.get(key);
    if (!dep) {
        depsMap.set(key, (dep = new Set()));
    }
    dep.add(activeEffect);
}

function trigger(t, k) {
    const depsMap = targetMap.get(t);
    if (!depsMap) return;
    const dep = depsMap.get(k);
    if (dep) {
        dep.forEach(e => e());
    }
}

function reactive(obj) {
    return new Proxy(obj, {
        get(t, k, r) {
            track(t, k);

            return Reflect.get(t, k, r);
        },
        set(t, k, v, r) {
            const result = Reflect.set(t, k, v, r);
            trigger(t, k);
            return result;
        }
    })
}

function effect(fn) {
    activeEffect = fn();
    fn();
    activeEffect = null;
}

const state = reactive({ count: 0 });

effect(() => {
    console.log(`Count: ${state.count}`)
})
state.count = 12;
console.log(state.count)