import { default as createDOM } from "./createDOM.js";

class Weather {
  #iconID;
  #iconDOM;
  #gradientBackgroundColor;

  constructor({ iconID, gradientBackgroundColor }) {
    this.#iconID = iconID;
    this.#iconDOM = this.getIconDOM(iconID);
    this.#gradientBackgroundColor = gradientBackgroundColor;
  }

  getIconDOM(iconID) {
    const svgSourceCode = import(`./weather-icons/${iconID}.svg`).then(
      (module) => module.default,
    );
    return createDOM(svgSourceCode);
  }

  get iconID() {
    return this.#iconID;
  }

  get iconDOM() {
    return this.#iconDOM;
  }

  get gradientBackgroundColor() {
    return this.#gradientBackgroundColor;
  }
}

class ClearDay extends Weather {
  constructor() {
    super({
      iconID: "clear-day",
      gradientBackgroundColor: ["#fad671", "#dadbf3"],
    });
  }
}

class ClearNight extends Weather {
  constructor() {
    super({
      iconID: "clear-night",
      gradientBackgroundColor: ["#03092b", "#393b5f"],
    });
  }
}

class Cloudy extends Weather {
  constructor() {
    super({
      iconID: "cloudy",
      gradientBackgroundColor: ["#adb6e7", "#dadbf3"],
    });
  }
}

class Fog extends Weather {
  constructor() {
    super({
      iconID: "fog",
      gradientBackgroundColor: ["#a3a3a3", "#ffffff"],
    });
  }
}

class PartlyCloudyDay extends Weather {
  constructor() {
    super({
      iconID: "partly-cloudy-day",
      gradientBackgroundColor: ["#d9dfb8", "#dadbf3"],
    });
  }
}

class PartlyCloudyNight extends Weather {
  constructor() {
    super({
      iconID: "partly-cloudy-night",
      gradientBackgroundColor: ["#545370", "#dadbf3"],
    });
  }
}

class Rain extends Weather {
  constructor() {
    super({
      iconID: "rain",
      gradientBackgroundColor: ["#dadbf3", "#6d70c5"],
    });
  }
}

class Snow extends Weather {
  constructor() {
    super({
      iconID: "snow",
      gradientBackgroundColor: ["#ffffff", "#c5c5c5"],
    });
  }
}

class Wind extends Weather {
  constructor() {
    super({
      iconID: "wind",
      gradientBackgroundColor: ["#afdbff", "#ffffff"],
    });
  }
}

export {
  ClearDay,
  ClearNight,
  Cloudy,
  Fog,
  PartlyCloudyDay,
  PartlyCloudyNight,
  Rain,
  Snow,
  Wind,
};
