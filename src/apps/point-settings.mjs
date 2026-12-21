import { MODULE_ID, modulePath } from '../constants.mjs';

const { ApplicationV2, HandlebarsApplicationMixin } = foundry.applications.api;

class BasePointSettings extends HandlebarsApplicationMixin(ApplicationV2) {
  static DEFAULT_OPTIONS = {
    form: { closeOnSubmit: true, handler: BasePointSettings.#onSubmit },
    position: { width: 600 },
    tag: 'form',
    window: { contentClasses: ['standard-form'] },
  };

  static PARTS = {
    form: { root: true, template: modulePath('templates/settings.hbs') },
    footer: { template: 'templates/generic/form-footer.hbs' },
  };

  /** Lazy: label defaults require i18n to be loaded. */
  static get settings() {
    const settingKey = `${MODULE_ID}.Settings.${this.i18nPrefix}`;
    const defaultKey = `${MODULE_ID}.Defaults.${this.i18nPrefix}`;

    return {
      Icon: {
        config: false,
        default: this.defaultIcon,
        hint: `${settingKey}.IconHint`,
        name: `${settingKey}.IconName`,
        scope: 'world',
        type: String,
      },
      LabelPlural: {
        config: false,
        default: game.i18n.localize(`${defaultKey}.LabelPlural`),
        hint: `${settingKey}.PluralHint`,
        name: `${settingKey}.PluralName`,
        scope: 'world',
        type: String,
      },
      LabelSingular: {
        config: false,
        default: game.i18n.localize(`${defaultKey}.LabelSingular`),
        hint: `${settingKey}.SingularHint`,
        name: `${settingKey}.SingularName`,
        scope: 'world',
        type: String,
      },
      UseArticleAn: {
        config: false,
        default: false,
        hint: `${settingKey}.UseAnHint`,
        name: `${settingKey}.UseAnName`,
        scope: 'world',
        type: Boolean,
      },
    };
  }

  static registerSettings() {
    for (const [key, config] of Object.entries(this.settings)) {
      game.settings.register(MODULE_ID, `${this.prefix}.${key}`, config);
    }
  }

  async _prepareContext() {
    const { prefix, settings } = this.constructor;

    return {
      buttons: [{ icon: 'fa-solid fa-floppy-disk', label: 'SETTINGS.Save', type: 'submit' }],
      settings: Object.entries(settings).map(([key, setting]) => ({
        ...setting,
        isCheckbox: setting.type === Boolean,
        key,
        value: game.settings.get(MODULE_ID, `${prefix}.${key}`),
      })),
    };
  }

  static async #onSubmit(_event, _form, formData) {
    const { prefix, settings } = this.constructor;

    for (const [key, setting] of Object.entries(settings)) {
      const value = formData.object[key];
      await game.settings.set(MODULE_ID, `${prefix}.${key}`, value === '' ? setting.default : value);
    }

    return foundry.applications.settings.SettingsConfig.reloadConfirm({ world: true });
  }
}

export class HeroPointSettings extends BasePointSettings {
  static DEFAULT_OPTIONS = {
    id: 'hero-point-settings',
    window: { title: `${MODULE_ID}.Settings.Hero.MenuName` },
  };

  static defaultIcon = 'fa-circle-h';
  static i18nPrefix = 'Hero';
  static prefix = 'HeroPoints';
}

export class MythicPointSettings extends BasePointSettings {
  static DEFAULT_OPTIONS = {
    id: 'mythic-point-settings',
    window: { title: `${MODULE_ID}.Settings.Mythic.MenuName` },
  };

  static defaultIcon = 'fa-circle-m';
  static i18nPrefix = 'Mythic';
  static prefix = 'MythicPoints';
}
