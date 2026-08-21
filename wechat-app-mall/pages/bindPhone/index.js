// pages/bindPhone/index.js

const app = getApp()
Page({

  /**
   * 页面的初始数据
   */
  data: {
   username:'',
   password:'',
   confirmPassword:'',
   isRegister:false
  },
  bindKeyInput: function (e) {
    this.setData({
      username: e.detail.value
    })
  },
  bindPassword:function(e){
    this.setData({
      password: e.detail.value
    })
  },
  bindConfirmPassword:function(e){
    this.setData({ confirmPassword: e.detail.value })
  },
  toggleMode:function(){
    this.setData({ isRegister: !this.data.isRegister, password:'', confirmPassword:'' })
  },
  submitFun:function(){
    if (this.data.isRegister && this.data.password !== this.data.confirmPassword) {
      wx.showToast({ title: '两次密码不一致', icon: 'none' })
      return
    }
    app.http(this.data.isRegister ? 'v1/auth/register' : 'v1/auth/login', {
      username: this.data.username,
      password: this.data.password
    },'POST')
      .then(res => {
        if (res.code == 200) {
          wx.setStorageSync('account', res.data)
          app.globalData.openid = res.data.openid
          app.globalData.userInfo = res.data
          wx.reLaunch({
            url: "/pages/index/index"
          });
        }
      })
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
    wx.setNavigationBarTitle({ title: '账号登录' })
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady: function () {
  
  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow: function () {
  
  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide: function () {
  
  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload: function () {
  
  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh: function () {
  
  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom: function () {
  
  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage: function () {
  
  }
})