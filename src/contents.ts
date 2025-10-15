import { Color } from "three";
import { MyDisplay } from "./core/myDisplay";
import { Tween } from "./core/tween";
import { Util } from "./libs/util";
import { Func } from "./core/func";
import { MousePointer } from "./core/mousePointer";


export class Contents extends MyDisplay {

  public static ITEM_NUM = 4;
  public static INNER_NUM = 4;

  protected _id:number;
  private _item:Array<Item> = [];

  constructor(opt:any) {
    super(opt)

    this._id = opt.id;

    const num = Contents.INNER_NUM;
    for(let i = 0; i < num; i++) {
      const itemEl = document.createElement('span');
      itemEl.classList.add('item');
      this.getEl().append(itemEl);

      let txt = Util.randomArr('ACDEFGHIKLMNOPRSTUVWXYZ0123456789'.split(''));
      txt = '?'

      const item = new Item({
        id:i,
        el:itemEl,
        txt:txt,
        color:'#FFF',
      });
      this._item.push(item);
    }

    this._resize();
  }


  protected _update(): void {
    super._update();
  }


  protected _resize(): void {
    super._resize();
  }
}



export class Item extends MyDisplay {

  private _itemId:number;
  private _txt:Array<HTMLElement> = [];
  private _fontSize:number = 32 * 1;
  private _radius:number;

  constructor(opt:any) {
    super(opt)

    this._itemId = opt.id;

    const sw = Func.sw();
    const sh = Func.sh();
    const baseRadius = Math.min(sw, sh) * 0.5;
    this._radius = Util.map(this._itemId, 0, Contents.INNER_NUM - 1, baseRadius * 0.1, baseRadius * 0.5) * (this._itemId % 2 == 0 ? 0.25 : 1.5);

    // 円周に収まる数だけつくる
    const dist = this._radius * 0.5 * 3.14;
    // const num = ~~(dist / (this._fontSize * 0.65));
    let num = ~~(dist / (this._fontSize * 0.25));
    // console.log(this._radius)
    if(num % 2 != 0) num += 1

    // Tween.instance.set(this.getEl(), {
    //   // color:opt.color,
    //   // fontSize:this._fontSize
    // })

    for(let i = 0; i < num; i++) {
      const t = document.createElement('span');
      t.classList.add('item-txt');
      this.getEl().append(t);

      const isSmall = i % 2 == 0;
      if(isSmall) t.innerHTML = opt.txt;

      let col = new Color(0xffffff)
      col.offsetHSL(Util.random(0,1), 1, 0.5)

      const size = 1 * (this._itemId % 2 != 0 ? 1 : 1)
      // if(this._itemId % 2 != 0) col = new Color(0xff0000)

      if(!isSmall) {
        Tween.set(t, {
          width: size,
          height: size,
          // background: col.getStyle(),
          // border: '20px solid #FFF',
          borderRadius: '50%',
          display: 'none',
        })
      } else {
        Tween.set(t, {
          color: col.getStyle()
        })
      }

      this._txt.push(t);
    }

    this._resize();
  }


  protected _update(): void {
    super._update();

    const mx = MousePointer.instance.normal.x
    const my = MousePointer.instance.normal.y

    let radius = this._radius * Util.map(mx, -1, 1, 0, 1.5);

    const ang = (this._c * 0.5) * (this._itemId % 2 == 0 ? 1 : -1);
    this._txt.forEach((val,i) => {
      const fontSize = this.getRect(val);

      const radian = Util.radian(ang + (360 / this._txt.length) * i);
      const x = Math.sin(radian) * radius;
      const y = Math.cos(radian) * radius;

      const dx = -x;
      const dy = -y;
      const rot = Util.degree(Math.atan2(dy, dx)) + (my * -180);

      Tween.set(val, {
        x:x - fontSize.width * 0.5,
        y:y - fontSize.height * 0.5,
        rotationZ:rot,
        rotationX:0.01,
        fontSize:this._fontSize * 10,
      });
    })
  }
}