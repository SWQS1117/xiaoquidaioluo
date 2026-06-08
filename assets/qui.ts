import { _decorator, Button, Collider, Component, ICollisionEvent, instantiate, math, Node, Prefab, ProgressBar,Animation } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('qui')

export class qui extends Component {

    @property(Prefab)
    ballprefab: Prefab ;

    @property(ProgressBar)
    hpBar:ProgressBar;

    @property(Node)
    floorNode:Node;

    @property(Node)
    btnNode:Node=null;

    hp:number=1;

    currentball:Node=null;   //当前场上的球

    //监测
    protected onLoad(): void {

       

        // //碰撞监听-地板
        // const collider1=this.floorNode.getComponent(Collider);
        // collider1.on('onCollisionEnter',this.onCollider,this)

        // //按钮点击-生成球
        // const btn=this.btnNode.getComponent(Button);
        // btn.node.on('click',this.onButton,this);

        if (this.floorNode)
         { const collider1 = this.floorNode.getComponent(Collider);
             if (collider1)
                 {collider1.on('onCollisionEnter', this.onCollider, this);
                }
        }

        //按钮点击-生成球
        if (this.btnNode) {
         const btn = this.btnNode.getComponent(Button);
          if (btn) {
             btn.node.on('click', this.onButton, this);
          }
        }
    }

    onButton(){
        if (this.currentball) {
            return;
        }
        this.currentball=instantiate(this.ballprefab);
        this.currentball.setParent(this.node.parent);

        //位置
        const x=math.random()*20-10;
        this.currentball.setPosition(x,10,0);

        //重置血条
        this.hp=1;
        this.hpBar.progress=1;
    }

    // 小球碰撞地板
    onCollider(event:ICollisionEvent){
        if (!this.currentball)
            return;

         const anim=this.currentball.getComponent(Animation);
        if (anim) {
            anim.play('Bounce')
        }

        console.log('小球落地了');
        this.schedule(this.tick,0.5)

       
    }

    //扣血
    tick(){
        this.hp-=0.1;
        this.hpBar.progress=this.hp;

        if (this.hp<=0) {
            this.hp=0;
            this.hpBar.progress=0;

            //暂停扣血
            this.unschedule(this.tick);
            //销毁球
            this.currentball.destroy();
            this.currentball=null;

            console.log('球消失了');

        }
    }

}


