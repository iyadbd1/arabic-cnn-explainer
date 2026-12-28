<script>
  import { locale, toggleLocale, t } from './i18n';
</script>

<style>
	#header {
		height: 50px;
		display: flex;
		padding: 0 20px;
		align-items: center;
		background: rgb(30, 30, 30);
    justify-content: space-between;
	}

	#logo {
		display: flex;
		align-items: center;
	}

	#logo-text {
		font-size: 30px;
		color: var(--light-gray);
		font-family: 'A Love of Thunder';
		margin-right: 10px;
		white-space: nowrap;
	}

	:global(html[lang="ar"]) #logo-text {
		margin-right: 0;
		margin-left: 14px;
	}

	#svg-logo-tagline {
		font-size: 23px;
		fill: rgb(255, 255, 255);
		dominant-baseline: baseline;
		font-family: 'Neucha';
	}

	#ar-logo-tagline {
		font-size: 18px;
		font-weight: 500;
		color: rgb(245, 245, 245);
		font-family: 'IBM Plex Sans Arabic', sans-serif;
		white-space: nowrap;
		letter-spacing: 0;
	}

	.icons {
		display: flex;
		justify-content: flex-start;
		align-items: center;
	}

	.icon {
		width: 27px;
		height: 27px;
		margin-left: 15px;
	}

	:global(html[lang="ar"]) .icon {
		margin-left: 0;
		margin-right: 15px;
	}

	.icon a{
		width: 100%;
		height: 100%;
	}

	.icon img {
    width: 100%;
    height: 100%;
    object-fit: contain;
	}

	.lang-toggle {
		display: inline-flex;
		align-items: center;
		gap: 5px;
		height: 28px;
		padding: 0 10px;
		margin-left: 15px;
		border: 1px solid rgba(255, 255, 255, 0.28);
		border-radius: 4px;
		background: transparent;
		color: rgba(255, 255, 255, 0.55);
		font-size: 13px;
		font-weight: 500;
		cursor: pointer;
		transition: border-color 200ms ease, background 200ms ease, color 200ms ease;
		white-space: nowrap;
	}

	:global(html[lang="ar"]) .lang-toggle {
		margin-left: 0;
		margin-right: 15px;
	}

	.lang-toggle:hover {
		border-color: rgba(255, 255, 255, 0.65);
		background: rgba(255, 255, 255, 0.08);
	}

	.lang-option.active {
		color: rgb(255, 255, 255);
		font-weight: 700;
	}

	.lang-option-ar {
		font-family: 'IBM Plex Sans Arabic', sans-serif;
	}

	.lang-sep {
		color: rgba(255, 255, 255, 0.35);
		font-size: 11px;
	}
</style>

<div id="header">

  <div id="logo">
    <div id="logo-text" dir="ltr">
      {$t('header.brand')}
    </div>

		{#if $locale === 'ar'}
			<span id="ar-logo-tagline" dir="rtl">
				{$t('header.tagline')}
			</span>
		{:else}
			<svg width="510px" height="50px" dir="ltr">
				<defs>
					<filter x="0%" y="0%" width="100%" height="100%" filterUnits="objectBoundingBox" id="chalk-texture">
						<feTurbulence type="fractalNoise" baseFrequency="2" numOctaves="5" stitchTiles="stitch" result="f1">
						</feTurbulence>
						<feColorMatrix type="matrix" values="0 0 0 0 0, 0 0 0 0 0, 0 0 0 0 0, 0 0 0 -1.5 1.5" result="f2">
						</feColorMatrix>
						<feComposite operator="in" in2="f2" in="SourceGraphic" result="f3">
						</feComposite>
					</filter>
				</defs>

				<g filter="url(#chalk-texture)" transform="translate(0, 35)">
					<text id="svg-logo-tagline">
						{$t('header.tagline')}
					</text>
				</g>
			</svg>
		{/if}
  </div>

	<div class="icons">

		<button
			type="button"
			class="lang-toggle"
			dir="ltr"
			on:click={toggleLocale}
			aria-label="{$t('header.toggleEn')} / {$t('header.toggleAr')} — {$t('header.toggleAriaLabel')}"
			title={$t('header.toggleAriaLabel')}
		>
			<span class="lang-option" class:active={$locale === 'en'}>{$t('header.toggleEn')}</span>
			<span class="lang-sep">/</span>
			<span class="lang-option lang-option-ar" class:active={$locale === 'ar'}>{$t('header.toggleAr')}</span>
		</button>
	
		<div class="icon" title={$t('header.paperTitle')}>
			<a target="_blank" href="https://arxiv.org/abs/2004.15004">
				<img src="PUBLIC_URL/assets/img/pdf.png" alt={$t('header.paperAlt')}/>
			</a>
		</div>

		<div class="icon" title={$t('header.videoTitle')}>
			<a target="_blank" href="https://youtu.be/HnWIHWFbuUQ">
				<img src="PUBLIC_URL/assets/img/youtube.png" alt={$t('header.videoAlt')}/>
			</a>
		</div>

		<div class="icon" title={$t('header.codeTitle')}>
			<a target="_blank" href="https://github.com/poloclub/cnn-explainer">
				<img src="PUBLIC_URL/assets/img/github.png" alt={$t('header.codeAlt')}/>
			</a>
		</div>

	</div>
</div>