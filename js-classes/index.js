function BaseBuilder(value) {
  this.value = value;
  this.queue = [];
}

BaseBuilder.prototype.plus = function () {
  var args = Array.prototype.slice.call(arguments);
  this.queue.push(function (val) {
    return this._plus(val, args);
  }.bind(this));
  return this;
};

BaseBuilder.prototype.minus = function () {
  var args = Array.prototype.slice.call(arguments);
  this.queue.push(function (val) {
    return this._minus(val, args);
  }.bind(this));
  return this;
};

BaseBuilder.prototype.multiply = function (n) {
  this.queue.push(function (val) {
    return this._multiply(val, n);
  }.bind(this));
  return this;
};

BaseBuilder.prototype.divide = function (n) {
  this.queue.push(function (val) {
    return this._divide(val, n);
  }.bind(this));
  return this;
};

BaseBuilder.prototype.get = function () {
  var result = this.value;
  for (var i = 0; i < this.queue.length; i++) {
    result = this.queue[i](result);
  }
  this.queue = [];
  this.value = result;
  return result;
};

class IntBuilder extends BaseBuilder {
  constructor(value = 0) {
    super(value);
  }

  _plus(val, args) {
    let sum = val;
    for (let i = 0; i < args.length; i++) {
      sum += args[i];
    }
    return sum;
  }

  _minus(val, args) {
    let diff = val;
    for (let i = 0; i < args.length; i++) {
      diff -= args[i];
    }
    return diff;
  }

  _multiply(val, n) {
    return val * n;
  }

  _divide(val, n) {
    return Math.floor(val / n);
  }

  mod(n) {
    this.queue.push((val) => {
      return val % n;
    });
    return this;
  }

  static random(from, to) {
    return Math.floor(Math.random() * (to - from + 1)) + from;
  }
}

function StringBuilder(value) {
  BaseBuilder.call(this, value === undefined ? "" : value);
}

StringBuilder.prototype = Object.create(BaseBuilder.prototype);
StringBuilder.prototype.constructor = StringBuilder;

StringBuilder.prototype._plus = function (val, args) {
  var result = val;
  for (var i = 0; i < args.length; i++) {
    result += args[i];
  }
  return result;
};

StringBuilder.prototype._minus = function (val, args) {
  var n = args[0];
  return val.substring(0, val.length - n);
};

StringBuilder.prototype._multiply = function (val, n) {
  return val.repeat(n);
};

StringBuilder.prototype._divide = function (val, n) {
  var k = Math.floor(val.length / n);
  return val.substring(0, k);
};

StringBuilder.prototype.remove = function (str) {
  this.queue.push(function (val) {
    return val.split(str).join("");
  });
  return this;
};

StringBuilder.prototype.sub = function (from, n) {
  this.queue.push(function (val) {
    return val.substring(from, from + n);
  });
  return this;
};
