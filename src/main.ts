import { App, Notice, parseFrontMatterAliases, Plugin, PluginSettingTab, Setting } from 'obsidian';

export interface CopyFileLinkHotkeySettings {
	useFirstAlias: boolean;
}

const DEFAULT_SETTINGS: CopyFileLinkHotkeySettings = {
	useFirstAlias: true
};

export default class CopyFileLinkHotkeyPlugin extends Plugin {
	settings: CopyFileLinkHotkeySettings;

	async onload() {
		this.settings = Object.assign(
			{},
			DEFAULT_SETTINGS,
			(await this.loadData()) as Partial<CopyFileLinkHotkeySettings>
		);
		this.addSettingTab(new CopyFileLinkSettingTab(this.app, this));
		this.addCommand({
			id: 'copy-file-link-wiki',
			name: 'Copy file link (wiki)',
			checkCallback: (checking: boolean) => {
				const file = this.app.workspace.getActiveFile();
				if (!file) return false;
				if (checking) return true;
				const linktext = this.app.metadataCache.fileToLinktext(file, file.path, true);
				let wikiLink = `[[${linktext}]]`;
				if (this.settings.useFirstAlias) {
					const cache = this.app.metadataCache.getFileCache(file);
					const aliases = parseFrontMatterAliases(cache?.frontmatter ?? null);
					const firstAlias = aliases?.[0];
					if (firstAlias) wikiLink = `[[${linktext}|${firstAlias}]]`;
				}
				navigator.clipboard.writeText(wikiLink).then(
					() => new Notice('Copied file link to clipboard'),
					() => new Notice('Failed to copy to clipboard')
				);
				return true;
			}
		});
	}

	onunload() {
	}
}

class CopyFileLinkSettingTab extends PluginSettingTab {
	plugin: CopyFileLinkHotkeyPlugin;

	constructor(app: App, plugin: CopyFileLinkHotkeyPlugin) {
		super(app, plugin);
		this.plugin = plugin;
	}

	display(): void {
		const { containerEl } = this;
		containerEl.empty();

		new Setting(containerEl)
			.setName('Copy first alias in file link')
			.setDesc('When on, files with aliases copy as [[link|first alias]].')
			.addToggle((toggle) => toggle
				.setValue(this.plugin.settings.useFirstAlias)
				.onChange(async (value) => {
					this.plugin.settings.useFirstAlias = value;
					await this.plugin.saveData(this.plugin.settings);
				}));
	}
}
