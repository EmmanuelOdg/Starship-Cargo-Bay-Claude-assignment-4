const totalWeight =
    document.querySelector(
        '#totalWeight',
    );
const meter =
    document.querySelector('#meter');
const crateCount =
    document.querySelector(
        '#crateCount',
    );
const crateName =
    document.querySelector(
        '#crateName',
    );
const crateWeight =
    document.querySelector(
        '#crateWeight',
    );
const crateType =
    document.querySelector(
        '#crateType',
    );
const messageBox =
    document.querySelector('#status');
const crateList =
    document.querySelector(
        '#crateList',
    );

class CargoError extends Error {
    constructor(message) {
        super(message);
        this.name = 'CargoError';
    }
}

function createCargo(maxWeight) {
    let items = [];

    function load(name, weight, type) {
        if (name.trim() === '') {
            throw new CargoError(
                'Crate name cant be empty, Pls input correctly',
            );
        }

        if (weight.trim() === '') {
            throw new CargoError(
                'Weight input cannot be empty. Pls fill it.',
            );
        }

        const weightNum =
            Number(weight);

        if (
            !Number.isFinite(
                weightNum,
            ) ||
            weightNum <= 0
        ) {
            throw new CargoError(
                'Pls input a valid weight',
            );
        }

        if (
            getTotal() + weightNum >
            maxWeight
        ) {
            throw new CargoError(
                `Maximum cargo capacity of ${maxWeight}kg exceeded`,
            );
        }

        const log = {
            name,
            weight: weightNum,
            type,
        };

        items.push(log);
    }

    function unLoad() {
        if (items.length <= 0) {
            throw new CargoError(
                'No crate left to remove',
            );
        }

        items.pop();
    }

    function empty() {
        items = [];
    }

    function getTotal() {
        return items.reduce(
            (a, b) => a + b.weight,
            0,
        );
    }

    function getCount() {
        return items.length;
    }

    return {
        load,
        unLoad,
        empty,
        getTotal,
        getCount,
    };
}

const execute = createCargo(100);

function updateStats() {
    crateCount.textContent =
        execute.getCount();

    const percentage =
        (execute.getTotal() / 100) *
        100;

    meter.style.width = `${percentage}%`;

    totalWeight.textContent =
        execute.getTotal();
}

function loadCrate() {
    try {
        const namee =
            crateName.value.toUpperCase();
        const weight =
            crateWeight.value;
        const type = crateType.value;

        execute.load(
            namee,
            weight,
            type,
        );

        const listEl =
            document.createElement(
                'li',
            );
        const crateNameSpan =
            document.createElement(
                'span',
            );
        const weightSpan =
            document.createElement(
                'span',
            );
        const optionSpan =
            document.createElement(
                'span',
            );

        listEl.className =
            'grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3 rounded-xl bg-white/10 border border-white/10 p-4';

        crateNameSpan.className =
            'text-xs font-bold min-w-0 break-words';

        weightSpan.className =
            'text-xs font-bold whitespace-nowrap justify-self-center';

        optionSpan.className =
            'text-xs font-bold px-3 py-1 rounded-full shrink-0 justify-self-end';

        crateNameSpan.textContent =
            namee;
        weightSpan.textContent = `${weight}kg`;
        optionSpan.textContent = type;

        if (type === 'Food') {
            optionSpan.classList.add(
                'bg-emerald-400/20',
                'text-emerald-300',
            );
        } else if (type === 'Fuel') {
            optionSpan.classList.add(
                'bg-orange-400/20',
                'text-orange-300',
            );
        } else if (type === 'Tools') {
            optionSpan.classList.add(
                'bg-sky-400/20',
                'text-sky-300',
            );
        }

        crateList.append(listEl);
        listEl.append(
            crateNameSpan,
            weightSpan,
            optionSpan,
        );

        updateStats();

        crateName.value = '';
        crateWeight.value = '';

        messageBox.textContent = '';
    } catch (error) {
        messageBox.textContent =
            error.message;
    }
}

function unloadLast() {
    try {
        execute.unLoad();

        const lastElem =
            crateList.lastElementChild;

        if (lastElem !== null) {
            lastElem.remove();
        }

        updateStats();

        messageBox.textContent = '';
    } catch (error) {
        messageBox.textContent =
            error.message;
    }
}

function emptyBay() {
    execute.empty();

    crateList.textContent = '';

    updateStats();

    messageBox.textContent = '';
}

function launch() {
    if (execute.getTotal() < 50) {
        messageBox.textContent =
            'Not enough cargo';
    } else {
        emptyBay();

        messageBox.textContent =
            'Launch Successful!!!';
    }
}
