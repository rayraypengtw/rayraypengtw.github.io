
import { GalleryItem } from './types';

/**
 * 💡 照片上傳建議：
 * 你可以將照片上傳到以下免費且穩定的圖床，然後將取得的「直接連結 (Direct Link)」貼到下方的 url 或 photos 陣列中：
 * 1. PostImages (https://postimages.org/) - 選擇 "Direct Link"
 * 2. Imgur (https://imgur.com/) - 需取得以 .jpg 或 .png 結尾的連結
 * 3. GitHub - 如果你有自己的 Repo，也可以直接引用 GitHub 的原始檔案連結
 * 
 * 下方的程式碼已經設定為「自動適應比例」，無論你上傳的是橫圖還是直圖，都會維持原始比例。
 */

export interface PhotographyProject extends GalleryItem {
  shortDesc?: string;
  photos: string[];
  model?: string;
  MUA?: string;
  year?: string;
}

export const PHOTOGRAPHY_DATA: PhotographyProject[] = [
  {
    id: 'p5',
    url: 'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775806834/urxizalxycqm48lyupza.jpg',
    title: 'Eat my heart please',
    year: '2025',
    category: '客製化人像寫真',
    shortDesc: 'It is like drifting through a dream:\nwe fall into death,\nand rise once more into life.\nTruth or illusion—\nit weighs on me the same.',
    model: '@guanmingport',
    photos: [
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775806834/urxizalxycqm48lyupza.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775806853/msguxhd90kz1lxlo6tl8.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775806863/w9j4kemkcj8szgxt7dlg.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775806871/hsvr3qfzyarmecm1t956.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775806876/buchghbqli1wft6tdpsi.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775806879/auhrva8kgrlbyip4vkrj.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775806883/y6wl6b2jp5bkogdya3q6.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775806886/ftufdn7hmo0wwaqihbme.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775806887/pbxu8dangjst11cmj10u.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775806889/egkx0cb5l1urzteozgtc.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775806890/lujsrzabi4dwltiiv5un.jpg'
    ]
  },
  {
    id: 'p2',
    url: 'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775806076/tzrmqw4etvcz1hroq5cb.jpg',
    title: '也許光曾存在過',
    year: '2025',
    category: '客製化人像寫真',
    shortDesc: '掙扎、撕裂與遺忘被漫長的陰影覆寫，濕氣在黑暗中滋生，將一切掩埋於緩慢爬行的青苔之下。Shadows overwrite the traces of the past; moss spreads through the dampness, burying history in layers of silence.',
    model:'@triangle_03',
    photos: [
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775806076/tzrmqw4etvcz1hroq5cb.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775806096/vayl3ldyket1zubznde3.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775806137/uckrctglplq1jzletjef.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775806177/q10swezpaizh1fj2nnrr.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775806196/bdako6izjpsovmmon3mr.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775806211/vmbikuytmg5k5oxf60rw.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775806242/co1ll5pprszivw2jgffc.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775806264/a6jmbclzfswzchorlwaj.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775806306/aothvq6sfjka1ahay3mx.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775806322/sfdfkuedwxenvaqrpagv.jpg'
    ]
  },
  {
    id: 'p3',
    url: 'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775806458/k6q21npejiyn7oko1pex.jpg',
    title: '大阪をちらりと',
    year: '2025',
    category: '素人寫真',
    shortDesc: '與在大阪的好友一起出門散散步！Take a walk with my friend in Osaka.',
    model:'@shinyuu1030',
    photos: [
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775806458/k6q21npejiyn7oko1pex.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775806469/mb2bikhbhp4v9c24yvvx.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775806474/xxdftuzg68fknjwvgwv6.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775806494/bd6mryndtjlwgnbbrfaz.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775806506/tsi5biv745vsz4cgdofq.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775806524/scjb6bv2roe0lx5xteex.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775806558/bpiqzer2etrgabygzkzg.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775806611/z14ylzpvdwxtjhx37cpj.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775806618/f2ce9o6idvjksrrudb08.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775806626/klrsljggjnmnsdtqpmn4.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775806634/djdr6fd43hvrn13bbc9b.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775806638/h2th7b29n6rm7bldso7g.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775806645/nk2obn88ntvadwu26oeh.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775806652/bxe2ldpxp8a1objnhodp.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775806660/l6ub7zyt23gevrd9gzgj.jpg'
    ]
  },
  {
    id: 'p4',
    url: 'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775806689/hhevn35usjgz81tfwd6v.jpg',
    title: 'Kyoto Kyoto!',
    year: '2025',
    category: '素人寫真',
    shortDesc: '紀錄京都發生的美好瞬間，同時也圓滿了我的和服拍攝夢！Kyoto moments caught on camera—finally lived out my dream kimono shoot!',
    model:'Yvonne x Wayne',
    photos: [
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775806689/hhevn35usjgz81tfwd6v.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775806704/ex1k9by08vgpej3f3mxr.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775806712/vy8lwg5hqptxpzjkbslk.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775806727/yrisd81jdvdeiqpxeere.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775806742/xaholstwiabavppwfxo2.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775806758/hmmb1j5obzulmggskdcd.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775806768/mcpfjibzycgojs5hmijc.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775806785/ladcvczhpyirz0hmrlph.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775806798/vfjfdmdskhcrenbhhcrr.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775806842/fzvnb542kh9xr48i2exc.jpg'
    ]
  },
  {
    id: 'p1',
    url: 'https://res.cloudinary.com/dec4vnmzg/image/upload/v1775794979/sls3ms8r1hnuduhgawbl.jpg',
    title: '頭前溪的夕陽',
    year: '2024',
    category: '素人寫真',
    shortDesc: '在夕陽逐漸落下的頭前溪旁，我們捕捉了最完美的光。Capturing the perfect light along Touqian River at sunset.',
    model:'@lingingggg_',
    MUA:'@jni_.beauty',
    photos: [
      'https://res.cloudinary.com/dec4vnmzg/image/upload/v1775794979/sls3ms8r1hnuduhgawbl.jpg',
      'https://res.cloudinary.com/dec4vnmzg/image/upload/v1775794993/lvujonkgyfhu5olanlxp.jpg',
      'https://res.cloudinary.com/dec4vnmzg/image/upload/v1775795004/dhcuxdwmgzujnz9ksxck.jpg',
      'https://res.cloudinary.com/dec4vnmzg/image/upload/v1775795019/x34anbqqyitehgk5kisy.jpg',
      'https://res.cloudinary.com/dec4vnmzg/image/upload/v1775795030/l9hehdohdekaseiwvnfp.jpg',
      'https://res.cloudinary.com/dec4vnmzg/image/upload/v1775795034/urj1tfkiihxxx9cq1pai.jpg',
      'https://res.cloudinary.com/dec4vnmzg/image/upload/v1775795047/ez39pbsmxctcmfia42gh.jpg',
      'https://res.cloudinary.com/dec4vnmzg/image/upload/v1775795076/vfbfsnaqnzo2tygdf4fd.jpg',
      'https://res.cloudinary.com/dec4vnmzg/image/upload/v1775795081/d3yw8m4ngcazztqgrjzr.jpg',
      'https://res.cloudinary.com/dec4vnmzg/image/upload/v1775795087/yeg3c4ec7dpxw8zrmwpv.jpg'
    ]
  },
  {
    id: 'p6',
    url: 'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775806943/f2mhtw8nbelbqcfjiwex.jpg',
    title: 'I Like it as ALWAYS',
    year: '2025',
    category: '客製化人像寫真',
    shortDesc: 'In the dark she curls,\nIn the cracks she breathes,\nIn the light she moves.\nMaybe life is just a dance,\nAnd she spins, and spins, and spins…',
    model: '@guanmingport',
    photos: [
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775806943/f2mhtw8nbelbqcfjiwex.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775806958/bwgyn4rojzlpoo9hpyif.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775806995/cezxhz70zcgwuo8udgbs.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775807013/p6ip4wsjk69i9qwpex6k.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775807017/zdvb89wvbtvdfaxtspzz.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775807022/wtnxywiboj87k41u2ny2.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775807030/qkyi2knqcdtwwpif3sba.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775807034/q5k9dtkfx482mavdnivq.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775807055/slhz0tjfzvlfupilf5fv.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775807067/ydcjojevggjaumoyvapn.jpg'
    ]
  },
  {
    id: 'p7',
    url: 'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775807050/mnx97gsvlqkvnmnzzfsn.jpg',
    title: '破繭而生',
    year: '2025',
    category: '客製化人像寫真',
    shortDesc: '從破繭而出，到緩慢而平實的舒展，\n伴隨著生長痛，那是撕裂，也是綻放的紋路。\nEmergence and a slow unfolding.\nGrowing pains: the scars of tearing that mark the path to bloom.',
    model: '@guanmingport',
    photos: [
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775807050/mnx97gsvlqkvnmnzzfsn.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775807054/xnnq02rgkakn5f5hxwaa.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775807058/auqsi3xzpeicpeav8s0s.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775807073/sn9m6v8qbmdi6m8ng2w1.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775807077/chivxub44lgakpimavhv.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775807080/cjtadjycqcfzwvaahfsu.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775807083/wq3tsdfkqjtdl6bw0kje.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775807085/sis499pu5yeuk8kfejaw.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775807090/igntbuijrmxblu0f1vs2.jpg'
    ]
  },
  {
    id: 'p8',
    url: 'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775807231/qovrqfngrcgcywp3kmc2.jpg',
    title: '今日もよろしくお願いします',
    year: '2025',
    category: '素人寫真',
    shortDesc: '天氣好就加了一百分！\nThe sky shines when it\'s blue.',
    model: '@__yunong',
    photos: [
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775807231/qovrqfngrcgcywp3kmc2.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775807241/wghgfn6bpwmmh0j4hn2d.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775807246/mcvcgzt3pk1a0rau81hs.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775807255/gpup5rprfesakvj9wlov.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775807270/hvjzenyymyuzf0o2mrtd.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775807311/f21pgvupzawxmpqvwozh.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775807355/mifaee8getcwskwsqsec.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775807375/efc399qkb4qgb0kqe9ft.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775807385/y5ew5anmf4rb8ij6yymt.jpg'
    ]
  },
  {
    id: 'p9',
    url: 'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775807310/gx7tvo8weiwga7bw39dq.jpg',
    title: 'ComMANd',
    year: '2025',
    category: '素人棚拍寫真',
    shortDesc: '以生理男為封面的雜誌模擬設計。Editorial Design: Male-centric Mockup',
    model: '@char1estsai',
    photos: [
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775807310/gx7tvo8weiwga7bw39dq.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775807335/wdwhqcyrsafmwkoymq6q.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775807355/hkydcmhaid542jwubwxk.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775807363/sxiucehwkk22sa8y2fgq.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775807368/krrgrrq7xdibizq35ytj.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775807375/ww7ltsjsboo1yqzk326e.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775807380/vwzn2wyvzwzamltdztjb.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775807400/ophdec1hgunwqvuzuktx.jpg'
    ]
  },
  {
    id: 'p10',
    url: 'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775807536/zxq8lzpig6un1lio8zfo.jpg',
    title: '城市中有光的角落',
    year: '2025',
    category: '素人寫真',
    shortDesc: '在城市中捕捉動態的瞬間，新竹老城區的散步拍拍之旅！\nHsinchu Old Town photowalk: Capturing urban moments.',
    model: '@weiweichen0723',
    photos: [
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775807536/zxq8lzpig6un1lio8zfo.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775807542/xt57bt5wj9llxltie2m3.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775807544/uhmsgrktqqaecmktcac3.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775807549/ce9rger9tjvpe3s76xlh.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775807553/hkb0kagmm7umuqy8cr3c.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775807557/bdjftrx2kapderouefej.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775807561/zwfcqgdj8yicldypjpv9.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775807570/ty9yuvu6ee0urpbdlgxc.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775807627/gidjqm3wpu4qavleewtr.jpg'
    ]
  },
  {
    id: 'p11',
    url: 'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775807688/enqwtq2jxlfz38910bfe.jpg',
    title: 'Next To You',
    year: '2024',
    category: '素人寫真',
    shortDesc: 'I see the love connection between them, and it’s truly my honor to capture something so beautiful.\n\nThe moon borrows light from the sun, but in each other’s sky,\nyou are both the sun.',
    model: '@phoebechou__ x @hantiiiii',
    photos: [
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775807688/enqwtq2jxlfz38910bfe.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775807694/apsphjt1ws19xfoczgo5.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775807697/rcnklskifpbsjgnntiu1.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775807706/kjbbsbeqqtygven3okvx.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775807716/yyzi4gbycwqtm8shgzqp.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775807600/pikviwnx6hnkmjag96xo.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775807613/wlh4lrobdsq3jv0z6bly.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775807639/vedd2rkewqjfv3sz7tle.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775807655/r4qwm2fmn7bxfuea9dyt.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775807668/fczr0qctqrb6uvnou88f.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775807563/ozvyfwwkon3swzmfvsj9.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775807569/rzujbqdpjbyckiwl8ls2.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775807577/rrc7n9kzsmyifivetvhb.jpg',
      'https://res.cloudinary.com/dutt5ibzr/image/upload/v1775807588/lqlt3w9ob17ban67dysd.jpg'
    ]
  }
];
