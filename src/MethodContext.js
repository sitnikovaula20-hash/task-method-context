import { EventEmitter } from './EventEmitter';

export const obj = {
    count: 0,
    callback: null,

    subscribe: function () {
        this.callback = function () {
            obj.count += 1;
        };
        EventEmitter.on('click', this.callback);
    },

    unsubscribe: function () {
        if (this.callback) {
            EventEmitter.off('click', this.callback);
        }
    },
};

export const obj1 = {
    first: function (...args) {
        return this.second(...args.reverse());
    },
    second: function (...args) {
        return args;
    },
};
