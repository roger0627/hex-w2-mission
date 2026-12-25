
<script setup>
  import { ref , onMounted } from 'vue'
  import axios from 'axios'
  const API_BASE = import.meta.env.VITE_API_BASE;
  const API_PATH = import.meta.env.VITE_API_PATH; 
  // const API_BASE = `https://ec-course-api.hexschool.io/v2`
  // const API_PATH = 'rogerchen0627'

  // 是否有授權,預設未取得
  const isAuth = ref(false)
  
  // 登入相關功能
  const formData = ref({
    username:'',
    password:''
  })
  async function handleSubmit(){
    try {
      const res = await axios.post(`${API_BASE}/admin/signin`,formData.value)
      const { token, expired } = res.data
      document.cookie = `hexToken=${token}; path=/; expires=${new Date(expired).toUTCString()}`
      axios.defaults.headers.common['Authorization'] = token;
      await getProducts()
      isAuth.value = true
    } catch(err) {
      console.log(err.response?.data?.message);
    }
  }

  // 取得產品列表
  const products = ref([])
  const tempProduct = ref(null)

  async function getProducts() {
   try {
      const res = await axios.get(`${ API_BASE }/api/${ API_PATH }/admin/products`)
      products.value = res.data.products
   } catch (err) {
      console.log(err.response?.data?.message);
   }
  }

  // 驗證是否有取得授權
  async function checklogin(){
    try {
      const token = document.cookie
        .split("; ")
        .find((row) => row.startsWith("hexToken"))
        ?.split("=")[1];

        // 不太理解
      if(!token) true
      axios.defaults.headers.common['Authorization'] = token;
      await axios.post(`${API_BASE}/api/user/check`)
      await getProducts()
      isAuth.value = true
    } catch (err) {
      console.log(err.response?.data?.message);
    }
  }

  onMounted(() => checklogin() )
</script>

<template>
  <div v-if="!isAuth" class="container login">
    <div class="row justify-content-center">
      <h1 class="h3 mb-3 font-weight-normal">
        請先登入
      </h1>
      <div class="col-8">
        <form id="form" class="form-signin" @submit.prevent="handleSubmit">
          <div class="form-floating mb-3">
            <input 
            type="email" 
            class="form-control" 
            id="username" 
            placeholder="name@example.com"  
            v-model="formData.username"
            required 
            autofocus
            >
            <label for="username">Email address</label>
          </div>
          <div class="form-floating">
            <input 
            type="password" 
            class="form-control" 
            id="password" 
            placeholder="Password" 
            v-model="formData.password"
            required
            >
            <label for="password">Password</label>
          </div>
          <button class="btn btn-lg btn-primary w-100 mt-3" type="submit">
            登入
          </button>
        </form>
      </div>
    </div>
    <p class="mt-5 mb-3 text-muted">
      &copy; 2026~∞ - 六角學院
    </p>
  </div>
  <!-- <template v-else > -->
    <div class="container" v-else>
      <div class="row py-3">
        <div class="col-md-6">
          <h2>產品列表</h2>
          <table class="table table-hover mt-4">
            <thead>
              <tr>
                <th width="150">產品名稱</th>
                <th width="120">
                  原價
                </th>
                <th width="120">
                  售價
                </th>
                <th width="150">
                  是否啟用
                </th>
                <th width="120">
                  查看細節
                </th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="product in products" :key="product.id">
                <td width="150">{{ product.title }}</td>
                <td width="120">
                  {{ product.origin_price }}
                </td>
                <td width="120">
                  {{ product.price }}
                </td>
                <td width="150">
                  <span class="text-success" v-if="product.is_enabled">啟用</span>
                  <span v-else>未啟用</span>
                </td>
                <td width="120">
                  <button type="button" class="btn btn-primary" @click="tempProduct = product">查看細節</button>
                </td>
              </tr>
            </tbody>
          </table>
          <p>目前有 <span>{{ products.length }}</span> 項產品</p>
        </div>
        <div class="col-md-6">
          <h2>單一產品細節</h2>
          <template v-if="tempProduct">
            <div class="card mb-3">
              <img :src="tempProduct.imageUrl" class="card-img-top primary-image" alt="主圖">
              <div class="card-body">
                <h5 class="card-title">
                  {{ tempProduct.title }}
                  <span class="badge bg-primary ms-2">{{ tempProduct.category }}</span>
                </h5>
                <p class="card-text">商品描述：{{ tempProduct.description }}</p>
                <p class="card-text">商品內容：{{ tempProduct.content }}</p>
                <div class="d-flex">
                  <p class="card-text me-2">{{ tempProduct.price }}</p>
                  <p class="card-text text-secondary"><del>{{ tempProduct.origin_price }}</del></p>
                  元 / {{ tempProduct.unit }}
                </div>
              </div>
            </div>
            <!-- <img v-for="url in tempProduct.imagesUrl" :key="url" :src="url" alt="副圖" class="images me-2"> -->
            <template v-for="url in tempProduct.imagesUrl" :key="url">
              <img :src="url" alt="副圖" class="images me-2">
            </template>
          </template>
          <template v-else>
            <p class="text-secondary">請選擇一個商品查看</p>
          </template>
        </div>
      </div>
    </div>
  <!-- </template> -->
</template>
<!-- {
"success": true,
"message": "登入成功",
"uid": "hNioCQULhFa0xFw82F97XYpzzZo2",
"token":
"eyJhbGciOiJSUzI1NiIsImtpZCI6Ii04Y29IUSJ9.eyJpc3MiOiJodHRwczovL3Nlc3Npb24uZmlyZWJhc2UuZ29vZ2xlLmNvbS92dWUtY291cnNlLWFwaSIsImF1ZCI6InZ1ZS1jb3Vyc2UtYXBpIiwiYXV0aF90aW1lIjoxNzk3NzYxMDExLCJ1c2VyX2lkIjoiaE5pb0NRVUxoRmEweEZ3ODJGOTdYWXB6elpvMiIsInN1YiI6ImhOaW9DUVVMaEZhMHhGdzgyRjk3WFlwenpabzIiLCJpYXQiOjE3OTc3NjEwMTEsImV4cCI6MTc5ODE5MzAxMSwiZW1haWwiOiJyb2cyMjIyMkBnbWFpbC5jb20iLCJlbWFpbF92ZXJpZmllZCI6ZmFsc2UsImZpcmViYXNlIjp7ImlkZW50aXRpZXMiOnsiZW1haWwiOlsicm9nMjIyMjJAZ21haWwuY29tIl19LCJzaWduX2luX3Byb3ZpZGVyIjoicGFzc3dvcmQifX0.rrxpRL7_QXMQ8k1eGoSIBg_SLkFhhUXfHF6Klm1GTlCwySyy5uXLst2QbN070GWTxJKW4Rg_GQR22_ALzpr_5VgYMOEKhVSGYZsxKqkrjh7JqF395FsKo6zTlMHWdJ90WoxSxzV5pH6Mq1rJHCPZr7cikPzBk0lKVScqnIZ73HUtuzV5_jyjZY7V-1H5Z0WO6gN9jLkeHwhyRJPuMYCSNQOABBkXfwGRhh0t15sVvXGrHBwi4IOVXno_Co-yITmYnRWt4NDairWWdFh7eRD_i1TvyPOlufTaZtQ2c-8cTIGaUY-gRpgAucGqtqU-cxeRp-Tl_b7WQ5VeUzcVDVCRUQ",
"expired": 1798193011317
} -->
