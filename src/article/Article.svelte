<script>
	import HyperparameterView from '../detail-view/Hyperparameterview.svelte';
  import Youtube from './Youtube.svelte';
  import { t } from '../i18n';

	let softmaxEquation = `$$\\text{Softmax}(x_{i}) = \\frac{\\exp(x_i)}{\\sum_j \\exp(x_j)}$$`;
	let reluEquation = `$$\\text{ReLU}(x) = \\max(0,x)$$`;

  let currentPlayer;
</script>

<style>
	#description {
    margin-bottom: 60px;
    margin-left: auto;
    margin-right: auto;
    max-width: 78ch;
  }

  #description h2 {
    color: #444;
    font-size: 40px;
    font-weight: 450;
    margin-bottom: 12px;
    margin-top: 60px;
  }

  #description h4 {
    color: #444;
    font-size: 32px;
    font-weight: 450;
    margin-bottom: 8px;
    margin-top: 44px;
  }

  #description h6 {
    color: #444;
    font-size: 24px;
    font-weight: 450;
    margin-bottom: 8px;
    margin-top: 44px;
  }

  #description p {
    margin: 16px 0;
  }

  #description p img {
    vertical-align: middle;
  }

  #description .figure-caption {
    font-size: 13px;
    margin-top: 5px;
  }

  #description ol {
    margin-left: 40px;
  }

  #description p, 
  #description div,
  #description li {
    color: #555;
    font-size: 17px;
    line-height: 1.6;
  }

  #description small {
    font-size: 12px;
  }

  #description ol li img {
    vertical-align: middle;
  }

  #description .video-link {
    color: #3273DC;
    cursor: pointer;
    font-weight: normal;
    text-decoration: none;
  }

  #description ul {
      list-style-type: disc;
      margin-top: -10px;
      margin-left: 40px;
      margin-bottom: 15px;
  }
    
  #description :global(a:hover),
  #description .video-link:hover {
    text-decoration: underline;
  }

  .figure, .video {
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
  }
</style>

<body>
  <div id="description">
    <h2>{@html $t('article.whatIsCnnHeading')}</h2>
    <p>{@html $t('article.whatIsCnnP1')}</p>
    <p>{@html $t('article.whatIsCnnP2')}</p>
    <ol>
        <li>{@html $t('article.whatIsCnnLi1')}</li>
        <li>{@html $t('article.whatIsCnnLi2')}</li>
        <li>{@html $t('article.whatIsCnnLi3')}</li>
        <li>{@html $t('article.whatIsCnnLi4')}</li>
        <li>{@html $t('article.whatIsCnnLi5')}</li>
    </ol>
    <p>{@html $t('article.whatIsCnnP3')}</p>
    <p>{@html $t('article.whatIsCnnP4')}</p>

      <h2>{@html $t('article.eachLayerHeading')}</h2>
      <p>{@html $t('article.eachLayerIntro')}</p>
      <h4 id='article-input'>{@html $t('article.inputHeading')}</h4>
      <p>
        {@html $t('article.inputPBeforeImg')}<img class="is-rounded" width="12%" height="12%" src="PUBLIC_URL/assets/figures/network_details.png" alt={$t('article.inputImgAlt')}/>{@html $t('article.inputPAfterImg')}
      </p>
      <h4 id='article-convolution'>{@html $t('article.convHeading')}</h4>
      <p>{@html $t('article.convP1')}</p>
    <p>{@html $t('article.convP2')}</p>
    <p>{@html $t('article.convP3')}</p>
    <div class="figure">
      <img src="PUBLIC_URL/assets/figures/convlayer_overview_demo.gif" alt={$t('article.fig1Alt')} width=60% height=60% align="middle"/>
      <div class="figure-caption">{@html $t('article.fig1Caption')}</div>
    </div>

    <p>{@html $t('article.convP4')}</p>
    <div class="figure">
      <img src="PUBLIC_URL/assets/figures/convlayer_detailedview_demo.gif" alt={$t('article.fig2Alt')} />
      <div class="figure-caption">{@html $t('article.fig2Caption')}</div>
    </div>
    <p>{@html $t('article.convP5')}</p>
    <p>{@html $t('article.convP6')}</p>
    <h6>{@html $t('article.hyperHeading')}</h6>
    <div dir="ltr">
        <HyperparameterView/>
    </div>
    <ol>
        <li>{@html $t('article.hyperLi1')}</li>
        <li>{@html $t('article.hyperLi2')}</li>
        <li>{@html $t('article.hyperLi3')}</li>
    </ol>
    <h4>{@html $t('article.activationHeading')}</h4>
    <h6 id='article-relu'>{@html $t('article.reluHeading')}</h6>
    <p>{@html $t('article.reluP1')}</p>
    <p>{@html $t('article.reluP2')}</p>
    <div class="equation-block" dir="ltr">{reluEquation}</div>
    <div class="figure">
    <img src="PUBLIC_URL/assets/figures/relu_graph.png" alt={$t('article.fig3Alt')} width="30%" height="30%"/>
      <div class="figure-caption">{@html $t('article.fig3Caption')}</div>
    </div>
    <p>{@html $t('article.reluP3')}</p>
    <h6 id='article-softmax'>{@html $t('article.softmaxHeading')}</h6>
    <div class="equation-block" dir="ltr">{softmaxEquation}</div>
    <p>{@html $t('article.softmaxP1')}</p>
    <p>{@html $t('article.softmaxP2')}</p>
    <div class="figure">
    <img src="PUBLIC_URL/assets/figures/softmax_animation.gif" alt={$t('article.fig4Alt')}/>
      <div class="figure-caption">{@html $t('article.fig4Caption')}</div>
    </div>
    <h4 id='article-pooling'>{@html $t('article.poolingHeading')}</h4>
    <p>{@html $t('article.poolingP1')}</p>
    <p>{@html $t('article.poolingP2')}</p>
    <p>{@html $t('article.poolingP3')}</p>
    <h4 id='article-flatten'>{@html $t('article.flattenHeading')}</h4>
    <p>{@html $t('article.flattenP1')}</p>

    <h2>{@html $t('article.interactiveHeading')}</h2>
    <ol>
        <li>{@html $t('article.interactiveLi1Before')}<img class="icon is-rounded" src="PUBLIC_URL/assets/figures/upload_image_icon.png" alt={$t('article.interactiveLi1Alt')}/>{@html $t('article.interactiveLi1After')}</li>
        <li>{@html $t('article.interactiveLi2Before')}<img class="is-rounded" width="12%" height="12%" src="PUBLIC_URL/assets/figures/heatmap_scale.png" alt={$t('article.interactiveLi2Alt')}/>{@html $t('article.interactiveLi2After')}</li>
        <li>{@html $t('article.interactiveLi3Before')}<img class="is-rounded" width="12%" height="12%" src="PUBLIC_URL/assets/figures/network_details.png" alt={$t('article.interactiveLi3Alt')}/>{@html $t('article.interactiveLi3After')}</li>
        <li>{@html $t('article.interactiveLi4Before')}<img class="icon is-rounded" src="PUBLIC_URL/assets/figures/play_button.png" alt={$t('article.interactiveLi4Alt')}/>{@html $t('article.interactiveLi4After')}</li>
      <li>{@html $t('article.interactiveLi5Before')}<img class="icon is-rounded" src="PUBLIC_URL/assets/figures/info_button.png" alt={$t('article.interactiveLi5Alt')}/>{@html $t('article.interactiveLi5After')}</li>
    </ol> 

    <h2>{@html $t('article.videoHeading')}</h2>
    <ul>
      <li class="video-link" on:click={currentPlayer.play(0)}>
        {@html $t('article.video1')}
        <small dir="ltr">(0:00-0:22)</small>
      </li>
      <li class="video-link" on:click={currentPlayer.play(27)}>
        {@html $t('article.video2')}
        <small dir="ltr">(0:27-0:37)</small>
      </li>
      <li class="video-link" on:click={currentPlayer.play(37)}>
        {@html $t('article.video3')}
        <small dir="ltr">(0:37-0:46)</small>
      </li>
      <li class="video-link" on:click={currentPlayer.play(46)}>
        {@html $t('article.video4')}
        <small dir="ltr">(0:46-1:21)</small>
      </li>
      <li class="video-link" on:click={currentPlayer.play(82)}>
        {@html $t('article.video5')}
        <small dir="ltr">(1:22-1:41)</small>
      </li>
      <li class="video-link" on:click={currentPlayer.play(101)}>
        {@html $t('article.video6')}
        <small dir="ltr">(1:41-2:02)</small>
      </li>
      <li class="video-link" on:click={currentPlayer.play(126)}>
        {@html $t('article.video7')}
        <small dir="ltr">(2:06-2:28)</small>
      </li>
      <li class="video-link" on:click={currentPlayer.play(149)}>
        {@html $t('article.video8')}
        <small dir="ltr">(2:29-2:54)</small>
      </li>
    </ul>
    <div class="video" dir="ltr">
      <Youtube videoId="HnWIHWFbuUQ" playerId="demo_video" bind:this={currentPlayer}/>
    </div>

    <h2>{@html $t('article.implHeading')}</h2>
    <p>{@html $t('article.implP')}</p>

    <h2>{@html $t('article.devHeading')}</h2>
    <p>{@html $t('article.devP')}</p>
  </div>
</body>
